import { useState, useRef, useEffect, useCallback } from 'react';
import {
    Linkedin,
    Twitter,
    Mail,
    Briefcase,
    ArrowRight,
    ArrowLeft,
    Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getImagePath } from '@/utils/helpers';
import { hexToRgba, useIsDark, useScrollAnimation } from './utils';

interface TeamMember {
    name: string;
    role: string;
    bio: string;
    image?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
}

interface TeamProps {
    settings?: any;
}

export default function Team({ settings }: TeamProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.team || {};

    const carouselRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const isDark = useIsDark(ref);
    const [isRtl, setIsRtl] = useState(
        () => typeof document !== 'undefined' && document.documentElement.dir === 'rtl'
    );

    useEffect(() => {
        if (typeof document === 'undefined') return;
        const syncRoot = () => {
            setIsRtl(document.documentElement.dir === 'rtl');
        };
        syncRoot();
        const observer = new MutationObserver(syncRoot);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['dir'],
        });
        return () => observer.disconnect();
    }, []);

    const colors = settings?.config_sections?.colors || {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#f59e0b',
    };
    const primaryColor = colors.primary || '#10b77f';
    const secondaryColor = colors.secondary || primaryColor;
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';

    const getImageUrl = (path?: string) => {
        if (!path) return null;
        if (path.startsWith('http://') || path.startsWith('https://')) return path;
        return getImagePath(path);
    };

    const getInitials = (name?: string) => {
        if (!name) return 'TM';
        const parts = name.trim().split(/\s+/);
        if (parts.length === 1) return parts[0].substring(0, 2);
        return `${parts[0][0]}${parts[parts.length - 1][0]}`;
    };

    const defaultMembers: TeamMember[] = [
        {
            name: 'Sarah Jenkins',
            role: t('Chief Executive Officer'),
            bio: t('Visionary tech leader with 12+ years spearheading enterprise cloud and modern ERP platforms.'),
            image: '',
            linkedin: 'https://linkedin.com',
            twitter: 'https://x.com',
            email: 'sarah@example.com',
        },
        {
            name: 'Marcus Chen',
            role: t('Chief Technology Officer'),
            bio: t('Distributed systems architect dedicated to rock-solid infrastructure, data privacy, and AI automation.'),
            image: '',
            linkedin: 'https://linkedin.com',
            twitter: 'https://x.com',
            email: 'marcus@example.com',
        },
        {
            name: 'Elena Rostova',
            role: t('Head of Product Design'),
            bio: t('User experience advocate crafting intuitive, human-centric workflows that empower modern teams.'),
            image: '',
            linkedin: 'https://linkedin.com',
            twitter: 'https://x.com',
            email: 'elena@example.com',
        },
        {
            name: 'David Patel',
            role: t('VP of People & Culture'),
            bio: t('Champion of modern workplace dynamics, organizational wellness, and progressive talent development.'),
            image: '',
            linkedin: 'https://linkedin.com',
            twitter: 'https://x.com',
            email: 'david@example.com',
        },
    ];

    let rawMembers = sectionData?.members;
    if (typeof rawMembers === 'string') {
        try {
            rawMembers = JSON.parse(rawMembers);
        } catch {
            rawMembers = [];
        }
    }

    const teamMembers: TeamMember[] =
        Array.isArray(rawMembers) && rawMembers.length > 0 ? rawMembers : defaultMembers;

    const checkScrollState = useCallback(() => {
        if (!carouselRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        const maxScroll = Math.max(0, scrollWidth - clientWidth);
        const currentScroll = isRtl ? Math.abs(scrollLeft) : scrollLeft;

        setCanScrollLeft(currentScroll > 15);
        setCanScrollRight(currentScroll < maxScroll - 15);

        const firstCard = carouselRef.current.firstElementChild as HTMLElement;
        if (firstCard) {
            const cardWidth = firstCard.offsetWidth + 24;
            const index = Math.round(currentScroll / cardWidth);
            setActiveIndex(Math.min(Math.max(0, index), teamMembers.length - 1));
        }
    }, [teamMembers.length, isRtl]);

    useEffect(() => {
        const el = carouselRef.current;
        if (!el) return;
        checkScrollState();
        el.addEventListener('scroll', checkScrollState, { passive: true });
        window.addEventListener('resize', checkScrollState);
        return () => {
            el.removeEventListener('scroll', checkScrollState);
            window.removeEventListener('resize', checkScrollState);
        };
    }, [checkScrollState]);

    const scrollPrev = () => {
        if (!carouselRef.current) return;
        const firstCard = carouselRef.current.firstElementChild as HTMLElement;
        const scrollAmount = firstCard ? firstCard.offsetWidth + 24 : 360;
        const direction = isRtl ? 1 : -1;
        carouselRef.current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    };

    const scrollNext = () => {
        if (!carouselRef.current) return;
        const firstCard = carouselRef.current.firstElementChild as HTMLElement;
        const scrollAmount = firstCard ? firstCard.offsetWidth + 24 : 360;
        const direction = isRtl ? -1 : 1;
        carouselRef.current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    };

    const scrollToIndex = (idx: number) => {
        if (!carouselRef.current) return;
        const firstCard = carouselRef.current.firstElementChild as HTMLElement;
        const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 360;
        const targetLeft = isRtl ? -idx * cardWidth : idx * cardWidth;
        carouselRef.current.scrollTo({ left: targetLeft, behavior: 'smooth' });
        setActiveIndex(idx);
    };

    const renderFormattedTitle = (rawTitle?: string) => {
        const defaultText = t('Meet Our Leadership Team');
        const titleText = rawTitle || defaultText;
        const words = titleText.trim().split(' ');
        if (words.length <= 2) {
            if (bgType === 'solid') {
                return (
                    <span style={{ color: primaryColor }} className="inline-block">
                        {titleText}
                    </span>
                );
            }
            return (
                <span
                    className="bg-clip-text text-transparent inline-block"
                    style={{
                        backgroundImage: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                    }}
                >
                    {titleText}
                </span>
            );
        }

        const highlightWords = words.slice(0, 2).join(' ');
        const remainingWords = words.slice(2).join(' ');

        return (
            <>
                {bgType === 'solid' ? (
                    <span style={{ color: primaryColor }} className="inline-block">
                        {highlightWords}
                    </span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent inline-block"
                        style={{
                            backgroundImage: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                        }}
                    >
                        {highlightWords}
                    </span>
                )}{' '}
                <span className="text-gray-900 dark:text-gray-100">{remainingWords}</span>
            </>
        );
    };

    return (
        <section
            id="team"
            ref={ref}
            className="py-16 sm:py-20 lg:py-24 bg-transparent relative select-none overflow-hidden transition-colors duration-300"
        >
            <style>{`
                .team-scroll-track::-webkit-scrollbar {
                    display: none;
                }
                .team-scroll-track {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .team-cta-btn,
                .team-cta-btn:hover,
                .team-cta-btn:focus,
                .team-cta-btn:active,
                .team-cta-btn:visited {
                    color: #ffffff !important;
                }
                .team-cta-btn:hover {
                    filter: brightness(0.92);
                }
                @keyframes team-ring-spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                @keyframes team-glow-pulse {
                    0%, 100% { opacity: 0.2; transform: translate(-50%, 0) scale(0.95); }
                    50% { opacity: 0.45; transform: translate(-50%, 0) scale(1.08); }
                }
            `}</style>

            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[350px] sm:h-[450px] rounded-full pointer-events-none blur-3xl opacity-15 dark:opacity-10 -z-10"
                style={{
                    background: `radial-gradient(circle at 50% 50%, ${hexToRgba(primaryColor, 0.4)} 0%, transparent 70%)`,
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div
                    className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-14 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                >
                    <div className="max-w-2xl text-start">
                        <div
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4 backdrop-blur-md border shadow-xs transition-all duration-300"
                            style={{
                                backgroundColor: hexToRgba(primaryColor, isDark ? 0.16 : 0.08),
                                borderColor: hexToRgba(primaryColor, isDark ? 0.35 : 0.25),
                                color: primaryColor,
                            }}
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{sectionData?.badge_text || t('Our People')}</span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 leading-[1.15]">
                            {renderFormattedTitle(sectionData?.title)}
                        </h2>

                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                            {sectionData?.subtitle ||
                                t('We are a passionate team of innovators, designers, and problem solvers committed to making business management effortless.')}
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
                        <button
                            type="button"
                            onClick={scrollPrev}
                            disabled={!canScrollLeft}
                            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                                isDark
                                    ? 'bg-zinc-900/80 border-zinc-800 text-gray-200 hover:bg-zinc-800 shadow-sm'
                                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 shadow-xs'
                            }`}
                            style={{
                                boxShadow: canScrollLeft ? `0 2px 8px ${hexToRgba(primaryColor, 0.15)}` : undefined,
                            }}
                            onMouseEnter={(e) => {
                                if (canScrollLeft) {
                                    e.currentTarget.style.borderColor = primaryColor;
                                    e.currentTarget.style.color = primaryColor;
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '';
                                e.currentTarget.style.color = '';
                            }}
                            aria-label={t('Previous team members')}
                        >
                            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                        </button>

                        <button
                            type="button"
                            onClick={scrollNext}
                            disabled={!canScrollRight}
                            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                                isDark
                                    ? 'bg-zinc-900/80 border-zinc-800 text-gray-200 hover:bg-zinc-800 shadow-sm'
                                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 shadow-xs'
                            }`}
                            style={{
                                boxShadow: canScrollRight ? `0 2px 8px ${hexToRgba(primaryColor, 0.15)}` : undefined,
                            }}
                            onMouseEnter={(e) => {
                                if (canScrollRight) {
                                    e.currentTarget.style.borderColor = primaryColor;
                                    e.currentTarget.style.color = primaryColor;
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '';
                                e.currentTarget.style.color = '';
                            }}
                            aria-label={t('Next team members')}
                        >
                            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                        </button>
                    </div>
                </div>

                <div
                    ref={carouselRef}
                    className="team-scroll-track flex items-stretch gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-4 pb-10 px-4 sm:px-6 -mx-4 sm:-mx-6"
                >
                    {teamMembers.map((member, index) => {
                        const imageUrl = member.image ? getImageUrl(member.image) : null;
                        const isFeatured = index === activeIndex;

                        return (
                            <div
                                key={index}
                                className={`group relative w-[290px] max-w-[calc(100vw-2.5rem)] sm:w-[330px] md:w-[360px] min-w-0 shrink-0 snap-center overflow-hidden rounded-3xl p-6 sm:p-7 flex flex-col justify-between border backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                                    isDark
                                        ? 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/95'
                                        : 'bg-white/95 border-gray-200/90 hover:border-gray-300 hover:bg-white shadow-sm'
                                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                style={{
                                    transitionDelay: `${index * 80}ms`,
                                    boxShadow: isFeatured
                                        ? `0 14px 32px -12px ${hexToRgba(primaryColor, isDark ? 0.32 : 0.18)}, 0 4px 14px -4px rgba(0, 0, 0, 0.05)`
                                        : undefined,
                                    borderColor: isFeatured ? hexToRgba(primaryColor, 0.5) : undefined,
                                }}
                            >
                                {/* Subtle top backdrop pattern */}
                                <div
                                    className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-35 dark:opacity-20 transition-opacity duration-500 group-hover:opacity-60"
                                    style={{
                                        backgroundImage: `radial-gradient(${hexToRgba(primaryColor, 0.35)} 1px, transparent 1px)`,
                                        backgroundSize: '14px 14px',
                                        maskImage: 'linear-gradient(to bottom, black 35%, transparent 100%)',
                                        WebkitMaskImage: 'linear-gradient(to bottom, black 35%, transparent 100%)',
                                    }}
                                />

                                {/* Top accent line */}
                                <div
                                    className={`absolute inset-x-0 top-0 h-1 transition-opacity duration-500 pointer-events-none ${
                                        isFeatured ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                    }`}
                                    style={{
                                        background:
                                            bgType === 'solid'
                                                ? primaryColor
                                                : `linear-gradient(90deg, transparent, ${primaryColor}, ${secondaryColor}, transparent)`,
                                    }}
                                />

                                {/* Ambient Halo Behind Avatar */}
                                <div
                                    className="absolute top-8 left-1/2 w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                    style={{
                                        backgroundColor: hexToRgba(primaryColor, 0.25),
                                        animation: 'team-glow-pulse 3s ease-in-out infinite',
                                    }}
                                />

                                <div className="relative z-10 min-w-0 w-full">
                                    {/* Avatar Stage */}
                                    <div className="relative mt-2 mb-6 flex justify-center">
                                        <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                                            {/* Orbiting dashed ring */}
                                            <div
                                                className={`pointer-events-none absolute inset-0 rounded-full border border-dashed transition-opacity duration-500 ${
                                                    isFeatured ? 'opacity-70' : 'opacity-0 group-hover:opacity-80'
                                                }`}
                                                style={{
                                                    borderColor: hexToRgba(primaryColor, 0.45),
                                                    animation: 'team-ring-spin 16s linear infinite',
                                                }}
                                            >
                                                <span
                                                    className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full"
                                                    style={{
                                                        backgroundColor: primaryColor,
                                                        boxShadow: `0 0 8px ${primaryColor}`,
                                                    }}
                                                />
                                            </div>

                                            {/* Brand Ring + Portrait */}
                                            <div
                                                className="relative w-24 h-24 sm:w-[106px] sm:h-[106px] rounded-full p-[3px] transition-transform duration-500 group-hover:scale-105 shadow-lg"
                                                style={{
                                                    background:
                                                        bgType === 'solid'
                                                            ? primaryColor
                                                            : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                                                    boxShadow: `0 12px 26px -10px ${hexToRgba(primaryColor, 0.45)}`,
                                                }}
                                            >
                                                <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-zinc-950 ring-2 ring-white dark:ring-zinc-900 flex items-center justify-center relative">
                                                    {imageUrl ? (
                                                        <img
                                                            src={imageUrl}
                                                            alt={member.name}
                                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                            onError={(e) => {
                                                                (e.currentTarget as HTMLElement).style.display = 'none';
                                                                const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                                                                if (fallback) (fallback as HTMLElement).style.display = 'flex';
                                                            }}
                                                        />
                                                    ) : null}
                                                    <div
                                                        className={`avatar-fallback w-full h-full flex items-center justify-center font-black text-xl sm:text-2xl text-white tracking-wider transition-transform duration-500 group-hover:scale-105 ${
                                                            imageUrl ? 'hidden' : 'flex'
                                                        }`}
                                                        style={{
                                                            background:
                                                                bgType === 'solid'
                                                                    ? primaryColor
                                                                    : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                                                        }}
                                                    >
                                                        {getInitials(member.name)}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {member.role && (
                                        <div className="text-center mb-2.5">
                                            <span
                                                className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold tracking-wide transition-all duration-300 group-hover:scale-105"
                                                style={{
                                                    backgroundColor: hexToRgba(primaryColor, isDark ? 0.18 : 0.09),
                                                    color: primaryColor,
                                                    border: `1px solid ${hexToRgba(primaryColor, isDark ? 0.35 : 0.25)}`,
                                                }}
                                            >
                                                {member.role}
                                            </span>
                                        </div>
                                    )}

                                    <h3 className="text-lg sm:text-xl font-extrabold text-center text-gray-900 dark:text-gray-100 mb-2 transition-colors duration-300">
                                        {member.name}
                                    </h3>

                                    {member.bio && (
                                        <p className="w-full break-words whitespace-normal text-xs sm:text-sm text-center text-gray-600 dark:text-gray-400 leading-relaxed mb-5 line-clamp-3 font-normal">
                                            {member.bio}
                                        </p>
                                    )}
                                </div>

                                <div className="relative z-10 min-w-0 w-full">
                                    <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-center gap-2.5 w-full">
                                    {member.linkedin && (
                                        <a
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${member.name} LinkedIn`}
                                            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 border cursor-pointer hover:scale-110 ${
                                                isDark
                                                    ? 'border-zinc-800 bg-zinc-950/70 text-gray-400 hover:text-white'
                                                    : 'border-gray-200 bg-gray-50/80 text-gray-600 hover:text-gray-900 shadow-2xs'
                                            }`}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = primaryColor;
                                                e.currentTarget.style.borderColor = primaryColor;
                                                e.currentTarget.style.color = '#ffffff';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '';
                                                e.currentTarget.style.borderColor = '';
                                                e.currentTarget.style.color = '';
                                            }}
                                        >
                                            <Linkedin className="w-4 h-4" />
                                        </a>
                                    )}

                                    {member.twitter && (
                                        <a
                                            href={member.twitter}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${member.name} Twitter / X`}
                                            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 border cursor-pointer hover:scale-110 ${
                                                isDark
                                                    ? 'border-zinc-800 bg-zinc-950/70 text-gray-400 hover:text-white'
                                                    : 'border-gray-200 bg-gray-50/80 text-gray-600 hover:text-gray-900 shadow-2xs'
                                            }`}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = primaryColor;
                                                e.currentTarget.style.borderColor = primaryColor;
                                                e.currentTarget.style.color = '#ffffff';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '';
                                                e.currentTarget.style.borderColor = '';
                                                e.currentTarget.style.color = '';
                                            }}
                                        >
                                            <Twitter className="w-4 h-4" />
                                        </a>
                                    )}

                                    {member.email && (
                                        <a
                                            href={`mailto:${member.email}`}
                                            aria-label={`Email ${member.name}`}
                                            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 border cursor-pointer hover:-translate-y-0.5 hover:scale-110 ${
                                                isDark
                                                    ? 'border-zinc-800 bg-zinc-950/70 text-gray-400 hover:text-white'
                                                    : 'border-gray-200 bg-gray-50/80 text-gray-600 hover:text-gray-900 shadow-2xs'
                                            }`}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = primaryColor;
                                                e.currentTarget.style.borderColor = primaryColor;
                                                e.currentTarget.style.color = '#ffffff';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '';
                                                e.currentTarget.style.borderColor = '';
                                                e.currentTarget.style.color = '';
                                            }}
                                        >
                                            <Mail className="w-4 h-4" />
                                        </a>
                                    )}
                                    </div>
                                    <div className="mt-4 h-1 w-full rounded-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ease-out ${
                                                isFeatured ? 'w-full' : 'w-10 group-hover:w-full'
                                            }`}
                                            style={{ backgroundColor: primaryColor }}
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {teamMembers.length > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-6">
                        {teamMembers.map((_, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => scrollToIndex(idx)}
                                className={`transition-all duration-300 cursor-pointer rounded-full ${
                                    idx === activeIndex
                                        ? 'w-7 h-2 shadow-xs'
                                        : 'w-2 h-2 bg-gray-300 dark:bg-zinc-700 hover:bg-gray-400 dark:hover:bg-zinc-600'
                                }`}
                                style={idx === activeIndex ? { backgroundColor: primaryColor } : undefined}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                )}

                {sectionData?.show_cta !== false &&
                    sectionData?.cta_enabled !== false && (
                        <div
                            className={`mt-12 sm:mt-16 lg:mt-20 transition-all duration-700 ease-out ${
                                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                            style={{ transitionDelay: '300ms' }}
                        >
                            <div
                                className={`relative overflow-hidden rounded-3xl p-8 sm:p-10 lg:p-12 border backdrop-blur-xl transition-all duration-500 shadow-xl ${
                                    isDark
                                        ? bgType === 'gradient'
                                            ? 'bg-gradient-to-br from-zinc-900/95 via-zinc-900/80 to-zinc-800/70 border-zinc-700/60'
                                            : 'bg-zinc-900/90 border-zinc-800'
                                        : bgType === 'gradient'
                                          ? 'bg-gradient-to-br from-white/95 via-white/90 to-gray-50/80 border-gray-200/90 shadow-sm'
                                          : 'bg-white border-gray-200 shadow-sm'
                                }`}
                            >
                                <div
                                    className="absolute -right-20 -top-20 w-72 h-72 rounded-full blur-3xl opacity-15 pointer-events-none"
                                    style={{ backgroundColor: primaryColor }}
                                />
                                {bgType === 'gradient' && (
                                    <div
                                        className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full blur-3xl opacity-15 pointer-events-none"
                                        style={{ backgroundColor: secondaryColor }}
                                    />
                                )}

                                <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">

                                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 tracking-tight">
                                        {sectionData?.cta_title || t('Want to Join Our Team?')}
                                    </h3>

                                    <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-2xl font-normal">
                                        {sectionData?.cta_description ||
                                            t("We're always looking for talented individuals to shape the future of business management.")}
                                    </p>

                                    <a
                                        href={sectionData?.cta_button_link || '#contact'}
                                        className="team-cta-btn group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 cursor-pointer !text-white hover:!text-white"
                                        style={{
                                            background:
                                                bgType === 'solid'
                                                    ? primaryColor
                                                    : `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                                            backgroundColor: primaryColor,
                                            color: '#ffffff',
                                        }}
                                    >
                                        <span>{sectionData?.cta_button_text || t('View Open Positions')}</span>
                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}
            </div>
        </section>
    );
}
