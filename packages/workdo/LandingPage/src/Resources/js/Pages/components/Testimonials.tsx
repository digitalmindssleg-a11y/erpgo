import { useState, useEffect, useRef } from 'react';
import { Star, Quote, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getImagePath } from '@/utils/helpers';
import { hexToRgba, useIsDark, useScrollAnimation } from './utils';

interface TestimonialItem {
    id?: number;
    name: string;
    role: string;
    company?: string;
    content: string;
    avatar?: string;
    rating?: number;
}

interface TestimonialsProps {
    settings?: any;
}

export default function Testimonials({ settings }: TestimonialsProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.testimonials || {};
    const layout = sectionData.layout || 'featured';

    const colors = settings?.config_sections?.colors || {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#f59e0b',
    };
    const primaryColor = colors.primary || '#10b77f';
    const secondaryColor = colors.secondary || primaryColor;
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const isSolid = bgType === 'solid';

    const isDark = useIsDark(ref);

    const getImageUrl = (path?: string) => {
        if (!path) return null;
        if (path.startsWith('http://') || path.startsWith('https://')) return path;
        return getImagePath(path);
    };

    const getInitials = (name?: string): string => {
        if (!name) return 'U';
        const parts = name.trim().split(/\s+/).filter(Boolean);
        if (parts.length === 0) return 'U';
        if (parts.length === 1) return parts[0].slice(0, 2);
        return `${parts[0][0]}${parts[parts.length - 1][0]}`;
    };

    const defaultTestimonials: TestimonialItem[] = [
        {
            id: 1,
            name: 'Rushangi Agrawal',
            role: t('Marketing Director'),
            company: 'Apex Media Group',
            content: t(
                'ERPGo SaaS unified our finance, CRM, and project workflows in one place. Onboarding was seamless and our team productivity jumped within the first month.'
            ),
            rating: 5,
        },
        {
            id: 2,
            name: 'Alice Johnson',
            role: t('Managing Partner'),
            company: 'Global Advisory Ltd.',
            content: t(
                'Automated billing cycles and real-time bank reconciliation eliminated hours of manual spreadsheet work every week for our accounting team.'
            ),
            rating: 5,
        },
        {
            id: 3,
            name: 'Robert Smith',
            role: t('Operations Lead'),
            company: 'Innovate Studio',
            content: t(
                'Having HRM, Kanban project tracking, and client invoicing connected under one roof gives our leadership complete visibility across every department.'
            ),
            rating: 5,
        },
        {
            id: 4,
            name: 'Maria Davis',
            role: t('Founder & CEO'),
            company: 'BrightFuture Agency',
            content: t(
                'Real-time analytics allow us to track revenue, expenses, and team capacity with complete clarity. It has dramatically improved our decision-making speed.'
            ),
            rating: 5,
        },
        {
            id: 5,
            name: 'David Lee',
            role: t('Business Consultant'),
            company: 'NextGen Consulting',
            content: t(
                'Managing multi-branch operations and role-based permissions is effortless. Our clients love the clean portal and fast turnaround times.'
            ),
            rating: 5,
        },
        {
            id: 6,
            name: 'Samantha Green',
            role: t('Sales Executive'),
            company: 'Velocity Ventures',
            content: t(
                'Our sales pipeline and POS checkout stay perfectly synced with inventory and accounting. Closing deals and generating invoices takes seconds.'
            ),
            rating: 5,
        },
    ];

    const rawList: TestimonialItem[] =
        Array.isArray(sectionData?.testimonials) && sectionData.testimonials.length > 0
            ? sectionData.testimonials
            : defaultTestimonials;

    const activeTestimonialsList: TestimonialItem[] = rawList.map((item, idx) => ({
        id: item.id || idx + 1,
        name: item.name || '',
        role: item.role || '',
        company: item.company || '',
        content: item.content || '',
        avatar: item.avatar || '',
        rating: Number(item.rating) || 5,
    }));

    const dynamicAvgRating =
        activeTestimonialsList.length > 0
            ? (
                  activeTestimonialsList.reduce((acc, cur) => acc + (cur.rating || 5), 0) /
                  activeTestimonialsList.length
              ).toFixed(1)
            : '5.0';

    const ratingScore = sectionData?.rating_score || `${dynamicAvgRating}/5`;
    const reviewsCountText =
        sectionData?.reviews_count || `${activeTestimonialsList.length} ${t('Verified Reviews')}`;
    const trustDescription =
        sectionData?.trust_description || t('Customer experiences that speak for themselves');

    const trustStats: Array<{ value: string; label: string }> =
        Array.isArray(sectionData?.trust_stats) && sectionData.trust_stats.length > 0
            ? sectionData.trust_stats
            : [
                  { value: '500+', label: t('Companies Served') },
                  { value: '99%', label: t('Customer Satisfaction') },
                  { value: '25K+', label: t('Active Teams') },
              ];

    const showTrustStrip = sectionData?.show_trust_stats !== false && trustStats.length > 0;

    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const touchStartXRef = useRef<number | null>(null);

    const safeIndex = activeTestimonialsList.length > 0 ? activeIndex % activeTestimonialsList.length : 0;

    useEffect(() => {
        if (layout === 'grid' || activeTestimonialsList.length <= 1 || isHovered) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % activeTestimonialsList.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [layout, activeTestimonialsList.length, isHovered]);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + activeTestimonialsList.length) % activeTestimonialsList.length);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % activeTestimonialsList.length);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartXRef.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartXRef.current === null) return;
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartXRef.current - touchEndX;
        if (Math.abs(diff) > 40) {
            if (diff > 0) handleNext();
            else handlePrev();
        }
        touchStartXRef.current = null;
    };

    const currentTestimonial = activeTestimonialsList[safeIndex] || activeTestimonialsList[0];

    const renderFormattedTitle = (rawTitle?: string) => {
        const defaultTitle = t('Why Businesses Trust Us? Hear It From Them!');
        const titleText = rawTitle || defaultTitle;
        const words = titleText.trim().split(' ');

        if (words.length <= 2) {
            return isSolid ? (
                <span style={{ color: primaryColor }} className="inline-block">
                    {titleText}
                </span>
            ) : (
                <span
                    className="bg-clip-text text-transparent inline-block"
                    style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                >
                    {titleText}
                </span>
            );
        }

        const splitIndex = Math.max(1, words.length - 4);
        const startPart = words.slice(0, splitIndex).join(' ');
        const highlightPart = words.slice(splitIndex).join(' ');

        return (
            <>
                <span>{startPart} </span>
                {isSolid ? (
                    <span style={{ color: primaryColor }} className="inline-block">
                        {highlightPart}
                    </span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent inline-block"
                        style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                    >
                        {highlightPart}
                    </span>
                )}
            </>
        );
    };

    return (
        <section
            id="testimonials"
            ref={ref}
            className="relative py-16 sm:py-20 lg:py-24 select-none bg-transparent overflow-hidden"
        >
            <style>{`
                @keyframes testimonial-fade-slide {
                    0% {
                        opacity: 0;
                        transform: translateY(10px) scale(0.99);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                @keyframes testimonial-progress {
                    0% { width: 0%; }
                    100% { width: 100%; }
                }
                .animate-testimonial-fade-slide {
                    animation: testimonial-fade-slide 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>

            {!isSolid && (
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[350px] sm:h-[450px] rounded-full pointer-events-none blur-3xl opacity-20 dark:opacity-10 -z-10"
                    style={{
                        background: `radial-gradient(circle at 50% 50%, ${hexToRgba(primaryColor, 0.35)} 0%, transparent 70%)`,
                    }}
                />
            )}

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                    className={`text-center mb-12 sm:mb-14 lg:mb-16 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                >
                    <div className="flex justify-center mb-4">
                        <div
                            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold border backdrop-blur-sm"
                            style={{
                                backgroundColor: hexToRgba(primaryColor, isDark ? 0.16 : 0.08),
                                borderColor: hexToRgba(primaryColor, isDark ? 0.35 : 0.25),
                                color: primaryColor,
                            }}
                        >
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>{sectionData?.badge_text || t('Testimonials')}</span>
                        </div>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] mb-4 text-gray-900 dark:text-gray-100">
                        {renderFormattedTitle(sectionData?.title)}
                    </h2>

                    <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed font-normal">
                        {sectionData?.subtitle ||
                            t('Hear how businesses across industries are transforming the way they work with our platform')}
                    </p>
                </div>

                {layout !== 'grid' ? (
                    <div
                        className={`grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch max-w-6xl mx-auto transition-all duration-700 delay-200 ease-out ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                    >
                        {/* Left Card: Trust Score Summary */}
                        <div
                            className="lg:col-span-4 relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 rounded-3xl border backdrop-blur-xl shadow-sm hover:shadow-xl transition-all duration-300 text-center sm:text-start items-center sm:items-start min-h-[340px]"
                            style={{
                                borderColor: hexToRgba(primaryColor, 0.3),
                                backgroundColor: hexToRgba(primaryColor, isDark ? 0.09 : 0.05),
                            }}
                        >
                            <div
                                className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-15"
                                style={{
                                    backgroundImage: `radial-gradient(${hexToRgba(primaryColor, 0.35)} 1px, transparent 1px)`,
                                    backgroundSize: '18px 18px',
                                }}
                            />

                            <div className="relative z-10 w-full">
                                <div className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-gray-100">
                                    {ratingScore}
                                </div>

                                <div className="flex items-center justify-center sm:justify-start gap-1 mt-2.5">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                        <Star
                                            key={idx}
                                            className="w-4 h-4"
                                            style={{ color: '#f59e0b', fill: '#f59e0b' }}
                                        />
                                    ))}
                                </div>

                                <div
                                    className="text-xs sm:text-sm font-bold mt-2 flex items-center justify-center sm:justify-start gap-1"
                                    style={{ color: primaryColor }}
                                >
                                    <span>{reviewsCountText}</span>
                                </div>

                                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-3 font-medium leading-relaxed max-w-[260px] mx-auto sm:mx-0">
                                    {trustDescription}
                                </p>
                            </div>

                            <div className="relative z-10 w-full flex flex-col items-center sm:items-start pt-6">
                                {activeTestimonialsList.length > 0 && (
                                    <div className="flex items-center -space-x-2.5 rtl:space-x-reverse">
                                        {activeTestimonialsList.slice(0, 4).map((item, idx) => {
                                            const avatarUrl = item.avatar ? getImageUrl(item.avatar) : null;
                                            return (
                                                <div
                                                    key={item.id || idx}
                                                    className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full ring-2 ring-white dark:ring-zinc-900 shadow-sm shrink-0 overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:z-10"
                                                    style={{ backgroundColor: primaryColor }}
                                                >
                                                    {avatarUrl ? (
                                                        <img
                                                            src={avatarUrl}
                                                            alt={item.name}
                                                            className="w-full h-full object-cover"
                                                            onError={(e) => {
                                                                (e.currentTarget as HTMLElement).style.display = 'none';
                                                                const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                                                                if (fallback) (fallback as HTMLElement).style.display = 'flex';
                                                            }}
                                                        />
                                                    ) : null}
                                                    <div
                                                        className={`avatar-fallback w-full h-full flex items-center justify-center text-white font-bold text-xs ${
                                                            avatarUrl ? 'hidden' : 'flex'
                                                        }`}
                                                        style={{ backgroundColor: primaryColor }}
                                                    >
                                                        {getInitials(item.name)}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        {activeTestimonialsList.length > 4 && (
                                            <div
                                                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full text-white ring-2 ring-white dark:ring-zinc-900 flex items-center justify-center text-xs font-bold shadow-sm shrink-0"
                                                style={{ backgroundColor: primaryColor }}
                                            >
                                                +{activeTestimonialsList.length - 4}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Card: Active Testimonial Slider */}
                        {currentTestimonial && (
                            <div
                                className="lg:col-span-8 flex flex-col justify-between p-6 sm:p-8 md:p-10 rounded-3xl border border-gray-200/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-xl min-h-[340px] relative overflow-hidden transition-all duration-300"
                                onMouseEnter={() => setIsHovered(true)}
                                onMouseLeave={() => setIsHovered(false)}
                                onTouchStart={handleTouchStart}
                                onTouchEnd={handleTouchEnd}
                            >
                                {/* Auto-advance progress line */}
                                {activeTestimonialsList.length > 1 && (
                                    <div className="absolute inset-x-0 top-0 h-1 bg-gray-100 dark:bg-zinc-800 overflow-hidden">
                                        <div
                                            key={`t-progress-${safeIndex}-${isHovered ? 'paused' : 'play'}`}
                                            className="h-full"
                                            style={{
                                                background: isSolid
                                                    ? primaryColor
                                                    : `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                                                animation: isHovered ? 'none' : 'testimonial-progress 4s linear forwards',
                                                width: isHovered ? '100%' : undefined,
                                            }}
                                        />
                                    </div>
                                )}

                                <div className="flex items-center justify-between gap-4 mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center gap-1">
                                            {Array.from({ length: 5 }).map((_, idx) => (
                                                <Star
                                                    key={idx}
                                                    className="w-4 sm:w-5 h-4 sm:h-5 transition-transform"
                                                    style={
                                                        idx < (currentTestimonial.rating || 5)
                                                            ? { color: '#f59e0b', fill: '#f59e0b' }
                                                            : { color: isDark ? '#3f3f46' : '#e5e7eb', fill: 'transparent' }
                                                    }
                                                />
                                            ))}
                                        </div>
                                        <span className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 ml-0.5">
                                            ({currentTestimonial.rating || 5}/5)
                                        </span>
                                    </div>

                                    <div
                                        className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs"
                                        style={{
                                            backgroundColor: hexToRgba(primaryColor, 0.12),
                                            color: primaryColor,
                                        }}
                                    >
                                        <Quote className="w-4 h-4 sm:w-5 sm:h-5" style={{ fill: primaryColor }} />
                                    </div>
                                </div>

                                <div className="relative my-4 sm:my-6 flex-1 flex flex-col justify-center">
                                    <p
                                        key={`quote-${safeIndex}`}
                                        className="text-base sm:text-lg md:text-xl text-gray-800 dark:text-gray-200 leading-relaxed font-normal italic animate-testimonial-fade-slide"
                                    >
                                        "{currentTestimonial.content}"
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center justify-between pt-5 border-t border-gray-100 dark:border-zinc-800/80 gap-4 mt-auto">
                                    <div
                                        key={`author-${safeIndex}`}
                                        className="flex items-center gap-3 sm:gap-3.5 min-w-0 animate-testimonial-fade-slide"
                                    >
                                        <div
                                            className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full shrink-0 ring-2 ring-gray-100 dark:ring-zinc-800 shadow-2xs overflow-hidden"
                                            style={{ backgroundColor: primaryColor }}
                                        >
                                            {currentTestimonial.avatar ? (
                                                <img
                                                    src={getImageUrl(currentTestimonial.avatar) || ''}
                                                    alt={currentTestimonial.name}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        (e.currentTarget as HTMLElement).style.display = 'none';
                                                        const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                                                        if (fallback) (fallback as HTMLElement).style.display = 'flex';
                                                    }}
                                                />
                                            ) : null}
                                            <div
                                                className={`avatar-fallback w-full h-full flex items-center justify-center text-white font-bold text-sm ${
                                                    currentTestimonial.avatar ? 'hidden' : 'flex'
                                                }`}
                                                style={{ backgroundColor: primaryColor }}
                                            >
                                                {getInitials(currentTestimonial.name)}
                                            </div>
                                        </div>
                                        <div className="text-start min-w-0">
                                            <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-gray-100 truncate">
                                                {currentTestimonial.name}
                                            </h4>
                                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                                                {currentTestimonial.role}
                                                {currentTestimonial.company && <span>, {currentTestimonial.company}</span>}
                                            </p>
                                        </div>
                                    </div>

                                    {activeTestimonialsList.length > 1 && (
                                        <div className="flex items-center gap-3 shrink-0">
                                            <div className="hidden sm:flex items-center gap-1.5">
                                                {activeTestimonialsList.map((_, idx) => (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={() => setActiveIndex(idx)}
                                                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                                            idx === safeIndex
                                                                ? 'w-6'
                                                                : 'w-2 bg-gray-300 dark:bg-zinc-700 hover:bg-gray-400'
                                                        }`}
                                                        style={idx === safeIndex ? { backgroundColor: primaryColor } : undefined}
                                                        aria-label={`Testimonial ${idx + 1}`}
                                                    />
                                                ))}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={handlePrev}
                                                    aria-label={t('Previous testimonial')}
                                                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-200/90 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-2xs"
                                                >
                                                    <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={handleNext}
                                                    aria-label={t('Next testimonial')}
                                                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-200/90 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-2xs"
                                                >
                                                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div
                        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto transition-all duration-700 delay-200 ease-out ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                    >
                        {activeTestimonialsList.map((item, idx) => (
                            <div
                                key={item.id || idx}
                                className="group relative overflow-hidden flex flex-col justify-between p-6 sm:p-7 rounded-3xl border border-gray-200/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
                                style={{ transitionDelay: `${idx * 60}ms` }}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <div className="flex items-center gap-1">
                                            {Array.from({ length: 5 }).map((_, sIdx) => (
                                                <Star
                                                    key={sIdx}
                                                    className="w-4 h-4"
                                                    style={
                                                        sIdx < (item.rating || 5)
                                                            ? { color: '#f59e0b', fill: '#f59e0b' }
                                                            : { color: isDark ? '#3f3f46' : '#e5e7eb', fill: 'transparent' }
                                                    }
                                                />
                                            ))}
                                        </div>
                                        <div
                                            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                                            style={{
                                                backgroundColor: hexToRgba(primaryColor, 0.12),
                                                color: primaryColor,
                                            }}
                                        >
                                            <Quote className="w-3.5 h-3.5" style={{ fill: primaryColor }} />
                                        </div>
                                    </div>

                                    <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed italic mb-6">
                                        "{item.content}"
                                    </p>
                                </div>

                                <div className="flex items-center gap-3.5 pt-4 border-t border-gray-100 dark:border-zinc-800/80">
                                    <div
                                        className="relative w-11 h-11 rounded-full shrink-0 ring-2 ring-gray-100 dark:ring-zinc-800 shadow-2xs overflow-hidden"
                                        style={{ backgroundColor: primaryColor }}
                                    >
                                        {item.avatar ? (
                                            <img
                                                src={getImageUrl(item.avatar) || ''}
                                                alt={item.name}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    (e.currentTarget as HTMLElement).style.display = 'none';
                                                    const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                                                    if (fallback) (fallback as HTMLElement).style.display = 'flex';
                                                }}
                                            />
                                        ) : null}
                                        <div
                                            className={`avatar-fallback w-full h-full flex items-center justify-center text-white font-bold text-sm ${
                                                item.avatar ? 'hidden' : 'flex'
                                            }`}
                                            style={{ backgroundColor: primaryColor }}
                                        >
                                            {getInitials(item.name)}
                                        </div>
                                    </div>
                                    <div className="min-w-0 text-start">
                                        <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-gray-100 truncate">
                                            {item.name}
                                        </h4>
                                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                                            {item.role}
                                            {item.company && <span>, {item.company}</span>}
                                        </p>
                                    </div>
                                </div>

                                <div
                                    className="mt-4 h-1 w-10 group-hover:w-full rounded-full transition-all duration-500 ease-out"
                                    style={{ backgroundColor: primaryColor }}
                                />
                            </div>
                        ))}
                    </div>
                )}

                {showTrustStrip && (
                    <div
                        className={`mt-12 sm:mt-16 text-center transition-all duration-700 delay-300 ease-out ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                    >
                        <div
                            className="max-w-4xl mx-auto rounded-3xl border backdrop-blur-xl p-6 sm:p-8 shadow-xs"
                            style={{
                                borderColor: hexToRgba(primaryColor, 0.25),
                                backgroundColor: hexToRgba(primaryColor, isDark ? 0.06 : 0.03),
                            }}
                        >
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                                {sectionData?.trust_title || t('Trusted by Businesses Worldwide')}
                            </h3>
                            <div className="flex justify-center items-center gap-8 sm:gap-16 flex-wrap">
                                {trustStats.map((stat, index) => (
                                    <div key={index} className="text-center min-w-[120px] transition-transform duration-300 hover:scale-105">
                                        <div className="text-2xl sm:text-3xl font-black" style={{ color: primaryColor }}>
                                            {stat.value}
                                        </div>
                                        <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 font-medium">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
