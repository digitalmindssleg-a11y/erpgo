import React, { useRef, useEffect, useState } from 'react';
import {
    Target,
    Heart,
    Award,
    Lightbulb,
    Star,
    Shield,
    Users,
    Zap,
    Sparkles,
    CheckCircle2,
    TrendingUp,
    Globe,
    Clock,
    Compass,
    Smile,
    Layers,
    ShieldCheck,
    Briefcase,
    Activity,
    Cpu,
    ArrowUpRight,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getImagePath } from '@/utils/helpers';
import { hexToRgba, useIsDark, useScrollAnimation } from './utils';

interface StatItem {
    value: string;
    label: string;
    color?: string;
}

interface ValueItem {
    title: string;
    description: string;
    icon: string;
    color?: string;
}

interface AboutProps {
    settings?: any;
}

const iconMap: Record<string, React.ComponentType<any>> = {
    target: Target,
    heart: Heart,
    award: Award,
    lightbulb: Lightbulb,
    star: Star,
    shield: Shield,
    users: Users,
    zap: Zap,
    sparkles: Sparkles,
    'check-circle': CheckCircle2,
    'trending-up': TrendingUp,
    globe: Globe,
    clock: Clock,
    compass: Compass,
    smile: Smile,
    layers: Layers,
    'shield-check': ShieldCheck,
    briefcase: Briefcase,
    activity: Activity,
    cpu: Cpu,
};

export default function About({ settings }: AboutProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const isDark = useIsDark(ref);
    const sectionData = settings?.config_sections?.sections?.about || {};

    const colors = settings?.config_sections?.colors || {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#065f46',
    };
    const primaryColor = colors.primary || '#10b77f';
    const secondaryColor = colors.secondary || primaryColor;
    const accentColor = colors.accent || primaryColor;
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const isSolid = bgType === 'solid';

    const sectionImage = sectionData?.image
        ? sectionData.image.startsWith('http://') || sectionData.image.startsWith('https://')
            ? sectionData.image
            : getImagePath(sectionData.image)
        : null;
    const layout = sectionData.layout || 'image-right';
    const isBackground = sectionData.is_background === true || sectionData.image_position === 'background';
    const imagePosition = isBackground ? 'background' : sectionData.image_position || 'right';
    const parallax = sectionData.parallax === true;

    const parallaxRef = useRef<HTMLDivElement>(null);
    const [parallaxOffset, setParallaxOffset] = useState(0);

    useEffect(() => {
        if (!parallax || !sectionImage) return;
        const handleScroll = () => {
            if (!parallaxRef.current) return;
            const rect = parallaxRef.current.getBoundingClientRect();
            const center = rect.top + rect.height / 2 - window.innerHeight / 2;
            setParallaxOffset(center * 0.15);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [parallax, sectionImage]);

    const valuePalette = [primaryColor, secondaryColor, accentColor];

    const defaultValues: ValueItem[] = [
        {
            icon: 'target',
            title: t('Our Mission'),
            description: t(
                'To empower growing businesses with an all-in-one cloud ERP that unifies finance, HR, sales, and operations.'
            ),
        },
        {
            icon: 'heart',
            title: t('Our Values'),
            description: t(
                'We prioritize clarity, speed, and reliability so every team can collaborate effortlessly without tool sprawl.'
            ),
        },
        {
            icon: 'award',
            title: t('Our Commitment'),
            description: t(
                'Delivering enterprise-grade security, continuous innovation, and responsive support to help your business scale.'
            ),
        },
        {
            icon: 'lightbulb',
            title: t('Our Vision'),
            description: t(
                'A connected workplace where real-time insights and automation turn complex operations into effortless growth.'
            ),
        },
    ];

    const defaultStats: StatItem[] = [
        { value: '5+ Years', label: t('Platform Innovation'), color: primaryColor },
        { value: '20,000+', label: t('Active Workspaces'), color: secondaryColor },
        { value: '99.9%', label: t('Uptime Reliability'), color: accentColor },
    ];

    const values: ValueItem[] =
        Array.isArray(sectionData?.values) && sectionData.values.length > 0 ? sectionData.values : defaultValues;

    const stats: StatItem[] =
        Array.isArray(sectionData?.stats) && sectionData.stats.length > 0 ? sectionData.stats : defaultStats;

    const resolveStatColor = (color?: string, fallbackIndex: number = 0): string => {
        if (isSolid) return primaryColor;
        if (!color) return valuePalette[fallbackIndex % valuePalette.length];
        const trimmed = color.trim().toLowerCase();
        const colorMap: Record<string, string> = {
            blue: '#3b82f6',
            green: '#10b981',
            purple: '#8b5cf6',
            orange: '#f59e0b',
            red: '#ef4444',
            yellow: '#eab308',
            cyan: '#06b6d4',
            indigo: '#6366f1',
            pink: '#ec4899',
            emerald: '#10b77f',
        };
        if (colorMap[trimmed]) return colorMap[trimmed];
        if (trimmed.startsWith('#') || trimmed.startsWith('rgb')) return color;
        return valuePalette[fallbackIndex % valuePalette.length];
    };

    const renderFormattedTitle = (rawTitle?: string) => {
        const defaultText = t('About ERPGo SaaS');
        const titleText = rawTitle || defaultText;
        const words = titleText.trim().split(' ');
        if (words.length <= 2) {
            return isSolid ? (
                <span style={{ color: primaryColor }} className="inline-block">
                    {titleText}
                </span>
            ) : (
                <span
                    className="bg-clip-text text-transparent inline-block"
                    style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)` }}
                >
                    {titleText}
                </span>
            );
        }

        const highlightWords = words.slice(0, 2).join(' ');
        const remainingWords = words.slice(2).join(' ');

        return (
            <>
                {isSolid ? (
                    <span style={{ color: primaryColor }} className="inline-block">
                        {highlightWords}
                    </span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent inline-block"
                        style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)` }}
                    >
                        {highlightWords}
                    </span>
                )}{' '}
                <span className="text-gray-900 dark:text-gray-100">{remainingWords}</span>
            </>
        );
    };

    const ImageBlock = () => (
        <div className="relative group mx-auto w-full max-w-xl lg:max-w-none">
            {!isSolid && (
                <div
                    className="absolute -inset-4 sm:-inset-6 rounded-3xl opacity-30 dark:opacity-20 blur-2xl transition-all duration-700 group-hover:opacity-50 pointer-events-none -z-10"
                    style={{
                        background: `radial-gradient(circle at center, ${primaryColor} 0%, ${secondaryColor} 65%, transparent 100%)`,
                    }}
                />
            )}

            <div
                className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border backdrop-blur-xl transition-all duration-500 hover:shadow-2xl ${isDark
                    ? 'border-zinc-800 bg-zinc-900/90 shadow-2xl shadow-black/40'
                    : 'border-gray-200/90 bg-white/95 shadow-xl'
                    }`}
            >
                {sectionImage ? (
                    <div className="relative p-2 sm:p-3 bg-gray-100/40 dark:bg-zinc-950/40">
                        <div className="relative w-full overflow-hidden rounded-xl sm:rounded-2xl bg-gray-100/50 dark:bg-zinc-800/50 shadow-inner flex items-center justify-center">
                            <img
                                src={sectionImage}
                                alt={sectionData.title || ''}
                                className="w-full h-auto max-h-[520px] object-contain block transition-transform duration-700 group-hover:scale-[1.02]"
                                style={
                                    parallax
                                        ? { transform: `translateY(${parallaxOffset}px)`, transition: 'transform 0.1s linear' }
                                        : undefined
                                }
                            />
                        </div>

                        {(sectionData.image_title || sectionData.image_subtitle) && (
                            <div
                                className="absolute bottom-5 start-5 z-20 flex items-center gap-3 px-4 py-2.5 rounded-2xl border backdrop-blur-md shadow-xl transition-transform duration-300 group-hover:-translate-y-0.5"
                                style={{
                                    borderColor: hexToRgba(primaryColor, isDark ? 0.35 : 0.25),
                                    backgroundColor: isDark ? 'rgba(24, 24, 27, 0.92)' : 'rgba(255, 255, 255, 0.94)',
                                }}
                            >
                                <div
                                    className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs"
                                    style={{
                                        backgroundColor: hexToRgba(primaryColor, 0.15),
                                        color: primaryColor,
                                    }}
                                >
                                    {(() => {
                                        const BadgeIcon = sectionData.image_icon ? iconMap[sectionData.image_icon] : null;
                                        if (BadgeIcon) return <BadgeIcon className="h-5 w-5" />;
                                        if (sectionData.image_icon) return <span className="text-base">{sectionData.image_icon}</span>;
                                        return <Sparkles className="h-5 w-5" />;
                                    })()}
                                </div>
                                <div className="text-start">
                                    {sectionData.image_title && (
                                        <div className="text-xs font-bold text-gray-900 dark:text-gray-100">
                                            {sectionData.image_title}
                                        </div>
                                    )}
                                    {sectionData.image_subtitle && (
                                        <div className="text-[11px] text-gray-500 dark:text-gray-400">
                                            {sectionData.image_subtitle}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="relative p-6 sm:p-8 bg-gray-50/60 dark:bg-zinc-950/60">
                        {!isSolid && (
                            <div
                                className="absolute inset-0 opacity-20 blur-2xl pointer-events-none"
                                style={{
                                    background: `radial-gradient(circle at 60% 40%, ${primaryColor} 0%, transparent 60%)`,
                                }}
                            />
                        )}

                        <div className="relative space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-3.5 rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 shadow-xs">
                                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                                        <span>{t('Workflow Efficiency')}</span>
                                        <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                                    </div>
                                    <div className="text-lg sm:text-xl font-black text-gray-900 dark:text-gray-100">
                                        98.6%
                                    </div>
                                    <div className="mt-2 h-1 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-700"
                                            style={{ width: '92%', backgroundColor: primaryColor }}
                                        />
                                    </div>
                                </div>

                                <div className="p-3.5 rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 shadow-xs">
                                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                                        <span>{t('Data Sync')}</span>
                                        <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
                                    </div>
                                    <div className="text-lg sm:text-xl font-black text-gray-900 dark:text-gray-100">
                                        100%
                                    </div>
                                    <div className="mt-2 h-1 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-700"
                                            style={{ width: '100%', backgroundColor: isSolid ? primaryColor : secondaryColor }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 shadow-xs">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <Activity className="h-4 w-4" style={{ color: primaryColor }} />
                                        <span className="text-xs font-bold text-gray-800 dark:text-gray-200">
                                            {t('Operations Growth Stream')}
                                        </span>
                                    </div>
                                    <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md">
                                        +24.8%
                                    </span>
                                </div>

                                <div className="h-20 w-full">
                                    <svg viewBox="0 0 300 80" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                                        <defs>
                                            <linearGradient id="aboutChartGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor={primaryColor} stopOpacity="0.3" />
                                                <stop offset="100%" stopColor={primaryColor} stopOpacity="0.0" />
                                            </linearGradient>
                                        </defs>
                                        <path
                                            d="M0,60 C40,55 70,30 110,40 C150,50 180,15 220,25 C260,35 280,10 300,15 L300,80 L0,80 Z"
                                            fill="url(#aboutChartGrad)"
                                        />
                                        <path
                                            d="M0,60 C40,55 70,30 110,40 C150,50 180,15 220,25 C260,35 280,10 300,15"
                                            fill="none"
                                            stroke={primaryColor}
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                        />
                                        <circle cx="220" cy="25" r="4" fill={primaryColor} className="animate-ping" opacity="0.75" />
                                        <circle cx="220" cy="25" r="3" fill={primaryColor} />
                                    </svg>
                                </div>
                            </div>

                            <div
                                className="flex items-center gap-3.5 p-3.5 rounded-2xl border backdrop-blur-md shadow-md"
                                style={{
                                    borderColor: hexToRgba(primaryColor, isDark ? 0.35 : 0.25),
                                    backgroundColor: isDark ? 'rgba(24, 24, 27, 0.9)' : 'rgba(255, 255, 255, 0.95)',
                                }}
                            >
                                <div
                                    className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs"
                                    style={{
                                        backgroundColor: hexToRgba(primaryColor, 0.15),
                                        color: primaryColor,
                                    }}
                                >
                                    {(() => {
                                        const BadgeIcon = sectionData.image_icon ? iconMap[sectionData.image_icon] : null;
                                        if (BadgeIcon) return <BadgeIcon className="h-5 w-5" />;
                                        if (sectionData.image_icon) return <span className="text-lg">{sectionData.image_icon}</span>;
                                        return <Sparkles className="h-5 w-5" />;
                                    })()}
                                </div>
                                <div className="text-start min-w-0 flex-1">
                                    <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-100 truncate">
                                        {sectionData.image_title || t('Built for Modern Enterprises')}
                                    </div>
                                    <div className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 truncate">
                                        {sectionData.image_subtitle || t('Unified automation for teams of all sizes.')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    const TextBlock = ({ centered = false }: { centered?: boolean }) => {
        const rawContent =
            sectionData.story_content ||
            t(
                'Founded to eliminate fragmented spreadsheets and disconnected tools, ERPGo SaaS gives growing companies a single source of truth across accounting, HR, CRM, projects, and retail operations.'
            );
        const storyParagraphs = rawContent
            ? rawContent.split('\n').filter((p: string) => p.trim().length > 0)
            : [];
        const storyTitle = sectionData.story_title || t('Empowering Modern Enterprises');

        return (
            <div className={centered ? 'text-center max-w-3xl mx-auto' : 'text-start'}>
                {storyTitle && (
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 dark:text-gray-100 leading-tight mb-5">
                        {storyTitle}
                    </h3>
                )}

                {sectionData.story_highlight && (
                    <div
                        className={`p-4 sm:p-5 rounded-2xl border-s-4 mb-6 backdrop-blur-sm transition-all ${isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-gray-50/80 border-gray-200'
                            }`}
                        style={{ borderInlineStartColor: primaryColor }}
                    >
                        <p className="text-sm sm:text-base font-semibold text-gray-800 dark:text-gray-200 italic leading-relaxed">
                            "{sectionData.story_highlight}"
                        </p>
                    </div>
                )}

                {storyParagraphs.length > 0 && (
                    <div className="space-y-4 mb-8 text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        {storyParagraphs.map((para: string, i: number) => (
                            <p
                                key={i}
                                className={i === 0 ? 'text-lg sm:text-xl font-medium text-gray-700 dark:text-gray-200' : ''}
                            >
                                {para}
                            </p>
                        ))}
                    </div>
                )}

                {stats.length > 0 && (
                    <div
                        className={`grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 ${centered ? 'max-w-2xl mx-auto justify-center' : ''
                            }`}
                    >
                        {stats.map((stat, index) => {
                            const statColor = resolveStatColor(stat.color, index);
                            return (
                                <div
                                    key={index}
                                    className={`group relative overflow-hidden rounded-2xl p-4 sm:p-5 border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-start ${isDark
                                        ? 'border-zinc-800 bg-zinc-900/90 hover:border-zinc-700 shadow-md shadow-black/20'
                                        : 'border-gray-200/90 bg-white/95 hover:border-gray-300 shadow-xs'
                                        }`}
                                >
                                    <div className="text-2xl sm:text-3xl font-black tracking-tight leading-none mb-1.5">
                                        <span className="inline-block" style={{ color: statColor }}>
                                            {stat.value}
                                        </span>
                                    </div>
                                    <div className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 leading-snug">
                                        {stat.label}
                                    </div>
                                    <div className="mt-3 h-1 w-10 rounded-full overflow-hidden bg-gray-200 dark:bg-zinc-800">
                                        <div
                                            className="h-full rounded-full transition-all duration-500 group-hover:w-full w-3/5"
                                            style={{ backgroundColor: statColor }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        );
    };

    const renderEditorialLayout = () => {
        const storyTitle = sectionData.story_title || t('Empowering Modern Enterprises');
        const rawStory =
            sectionData.story_content ||
            sectionData.description ||
            t(
                'Founded to eliminate fragmented spreadsheets and disconnected tools, ERPGo SaaS gives growing companies a single source of truth across accounting, HR, CRM, projects, and retail operations.'
            );
        const storyParagraphs = rawStory ? rawStory.split('\n').filter((p: string) => p.trim().length > 0) : [];

        return (
            <div className="space-y-6 sm:space-y-8 mb-12 sm:mb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
                    <div
                        className={`lg:col-span-7 rounded-3xl p-6 sm:p-8 lg:p-10 border backdrop-blur-xl flex flex-col justify-center text-start ${isDark
                            ? 'border-zinc-800 bg-zinc-900/85 shadow-xl shadow-black/20'
                            : 'border-gray-200/90 bg-white/95 shadow-md'
                            }`}
                    >
                        {storyTitle && (
                            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 dark:text-gray-100 leading-tight mb-4">
                                {storyTitle}
                            </h3>
                        )}
                        {sectionData.story_highlight && (
                            <div
                                className="p-4 rounded-xl border-s-4 mb-5 text-sm sm:text-base font-semibold italic text-gray-800 dark:text-gray-200 bg-gray-50/70 dark:bg-zinc-800/40"
                                style={{ borderInlineStartColor: primaryColor }}
                            >
                                "{sectionData.story_highlight}"
                            </div>
                        )}
                        {storyParagraphs.length > 0 && (
                            <div className="space-y-3 text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                                {storyParagraphs.map((para: string, i: number) => (
                                    <p
                                        key={i}
                                        className={i === 0 ? 'text-base sm:text-lg font-medium text-gray-700 dark:text-gray-200' : ''}
                                    >
                                        {para}
                                    </p>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-5 flex items-center">
                        <ImageBlock />
                    </div>
                </div>

                {stats.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                        {stats.map((stat, index) => {
                            const statColor = resolveStatColor(stat.color, index);
                            return (
                                <div
                                    key={index}
                                    className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${isDark
                                        ? 'border-zinc-800 bg-zinc-900/85 hover:border-zinc-700 shadow-md'
                                        : 'border-gray-200/90 bg-white/95 hover:border-gray-300 shadow-xs'
                                        }`}
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs font-mono font-bold tracking-wider text-gray-400">
                                            0{index + 1}
                                        </span>
                                        <ArrowUpRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </div>
                                    <div className="text-3xl sm:text-4xl font-black tracking-tight leading-none mb-2" style={{ color: statColor }}>
                                        {stat.value}
                                    </div>
                                    <div className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
                                        {stat.label}
                                    </div>
                                    <div className="mt-3 h-1 w-10 rounded-full overflow-hidden bg-gray-200 dark:bg-zinc-800">
                                        <div
                                            className="h-full rounded-full transition-all duration-500 group-hover:w-full w-3/5"
                                            style={{ backgroundColor: statColor }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        );
    };

    const renderStorySection = () => {
        if (layout === 'editorial') {
            return renderEditorialLayout();
        }

        if (layout === 'centered') {
            if (imagePosition === 'background' && sectionImage) {
                return (
                    <div
                        ref={parallaxRef}
                        className="relative rounded-2xl sm:rounded-3xl overflow-hidden mb-12 sm:mb-16 shadow-2xl border border-gray-200/80 dark:border-zinc-800/80"
                    >
                        <img
                            src={sectionImage}
                            alt={sectionData.title || ''}
                            className="w-full h-96 sm:h-[450px] object-cover"
                            style={
                                parallax
                                    ? {
                                        transform: `translateY(${parallaxOffset}px)`,
                                        transition: 'transform 0.1s linear',
                                        height: '115%',
                                        top: '-7%',
                                        position: 'relative',
                                    }
                                    : undefined
                            }
                        />
                        <div className="absolute inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center p-6 sm:p-10">
                            <div className="text-center text-white max-w-3xl">
                                {sectionData.story_title && (
                                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 tracking-tight leading-tight">
                                        {sectionData.story_title}
                                    </h3>
                                )}
                                {sectionData.story_highlight && (
                                    <div
                                        className="p-3.5 rounded-xl border-s-4 mb-5 text-sm sm:text-base font-semibold italic text-white/95 bg-white/10 max-w-2xl mx-auto text-start"
                                        style={{ borderInlineStartColor: primaryColor }}
                                    >
                                        "{sectionData.story_highlight}"
                                    </div>
                                )}
                                {sectionData.story_content && (
                                    <div className="mb-8 space-y-3 leading-relaxed opacity-90 text-sm sm:text-base max-w-2xl mx-auto">
                                        {sectionData.story_content
                                            .split('\n')
                                            .filter((p: string) => p.trim().length > 0)
                                            .map((para: string, i: number) => (
                                                <p key={i}>{para}</p>
                                            ))}
                                    </div>
                                )}
                                {stats.length > 0 && (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl mx-auto">
                                        {stats.map((stat, index) => {
                                            const statColor = resolveStatColor(stat.color, index);
                                            return (
                                                <div
                                                    key={index}
                                                    className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-center"
                                                >
                                                    <div className="text-2xl sm:text-3xl font-black text-white" style={{ color: statColor }}>
                                                        {stat.value}
                                                    </div>
                                                    <div className="text-xs text-white/80 font-medium mt-0.5">{stat.label}</div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            }

            return (
                <div className="space-y-12 sm:space-y-16 mb-12 sm:mb-16">
                    <TextBlock centered />
                    <div className="max-w-4xl mx-auto">
                        <ImageBlock />
                    </div>
                </div>
            );
        }

        if (layout === 'image-left') {
            return (
                <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center mb-12 sm:mb-16">
                    <div className="lg:col-span-6">
                        <ImageBlock />
                    </div>
                    <div className="lg:col-span-6">
                        <TextBlock />
                    </div>
                </div>
            );
        }

        return (
            <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center mb-12 sm:mb-16">
                <div className="lg:col-span-6">
                    <TextBlock />
                </div>
                <div className="lg:col-span-6">
                    <ImageBlock />
                </div>
            </div>
        );
    };

    return (
        <section
            id="about"
            ref={ref}
            className="relative py-16 sm:py-20 lg:py-24 overflow-hidden select-none bg-transparent"
        >
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                    className={`text-center mb-12 sm:mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    <div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-md mb-4 shadow-xs border transition-all duration-300"
                        style={{
                            backgroundColor: hexToRgba(primaryColor, isDark ? 0.16 : 0.08),
                            borderColor: hexToRgba(primaryColor, isDark ? 0.35 : 0.25),
                            color: primaryColor,
                        }}
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{sectionData.badge_text || t('About Us')}</span>
                    </div>

                    <h2
                        className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] mb-4 text-gray-900 dark:text-gray-100 transition-all duration-700 delay-100 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                            }`}
                    >
                        {renderFormattedTitle(sectionData.title)}
                    </h2>

                    <p
                        className={`text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed font-normal transition-all duration-700 delay-200 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                            }`}
                    >
                        {sectionData.description ||
                            t(
                                'Built for ambitious teams that demand clarity, speed, and control across every department.'
                            )}
                    </p>
                </div>

                <div
                    className={`transition-all duration-700 delay-300 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    {renderStorySection()}
                </div>

                {values.length > 0 && (
                    <div
                        className={`mt-14 sm:mt-16 transition-all duration-700 delay-300 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        {(sectionData.values_title || sectionData.values_subtitle) && (
                            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                                {sectionData.values_title && (
                                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-gray-100 mb-3">
                                        {sectionData.values_title}
                                    </h3>
                                )}
                                {sectionData.values_subtitle && (
                                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-normal leading-relaxed">
                                        {sectionData.values_subtitle}
                                    </p>
                                )}
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                            {values.map((value, index) => {
                                const IconComponent = iconMap[value.icon] || Target;
                                const itemColor = isSolid ? primaryColor : valuePalette[index % valuePalette.length];

                                return (
                                    <div
                                        key={index}
                                        className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl border backdrop-blur-xl p-6 sm:p-7 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl text-start ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                            } ${isDark
                                                ? 'border-zinc-800 bg-zinc-900/90 hover:border-zinc-700 shadow-lg shadow-black/30'
                                                : 'border-gray-200/90 bg-white/95 hover:border-gray-300 shadow-xs'
                                            }`}
                                        style={{ transitionDelay: `${250 + index * 80}ms` }}
                                    >
                                        {!isSolid && (
                                            <div
                                                className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-xl"
                                                style={{
                                                    background: `radial-gradient(circle at top left, ${hexToRgba(itemColor, 0.2)} 0%, transparent 70%)`,
                                                }}
                                            />
                                        )}

                                        <div className="flex items-center justify-between mb-5">
                                            <div
                                                className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-xs"
                                                style={{
                                                    backgroundColor: hexToRgba(itemColor, isDark ? 0.2 : 0.12),
                                                    color: itemColor,
                                                }}
                                            >
                                                <IconComponent className="h-6 w-6" />
                                            </div>
                                        </div>

                                        <h4 className="text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-2">
                                            {value.title}
                                        </h4>

                                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                                            {value.description}
                                        </p>
                                        <div className="mt-3 h-1 w-full rounded-full overflow-hidden bg-gray-200 dark:bg-zinc-800">
                                            <div
                                                className="h-full rounded-full transition-all duration-500 group-hover:w-full w-10"
                                                style={{ backgroundColor: itemColor }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
