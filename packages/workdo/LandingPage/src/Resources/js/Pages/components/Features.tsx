import { useState, useEffect, useRef } from 'react';
import { Building2, Calculator, Users, CreditCard, UserCheck, FolderOpen, ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { getAdminSetting, getImagePath } from '@/utils/helpers';
import { hexToRgba, useScrollAnimation, useIsDark } from './utils';

interface FeaturesProps {
    settings?: any;
}

const FEATURES_VARIANTS = {
    features1: {
        section: 'bg-transparent py-20 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight',
        subtitle: 'text-lg text-gray-600 dark:text-gray-400 mb-14 text-center max-w-2xl mx-auto leading-relaxed',
        grid: 'grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8',
        layout: 'grid'
    },
    features2: {
        section: 'bg-transparent py-20 relative overflow-hidden',
        container: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight',
        subtitle: 'text-lg text-gray-600 dark:text-gray-400 mb-14 text-center max-w-2xl mx-auto leading-relaxed',
        grid: 'space-y-5',
        layout: 'list'
    },
    features3: {
        section: 'bg-transparent py-20 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight',
        subtitle: 'text-lg text-gray-600 dark:text-gray-400 mb-14 text-center max-w-3xl mx-auto leading-relaxed',
        grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8',
        layout: 'cards'
    },
    features4: {
        section: 'bg-transparent py-16 sm:py-20 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-5 tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed',
        grid: 'grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center',
        layout: 'split'
    },
    features5: {
        section: 'bg-transparent py-14 sm:py-20 overflow-hidden relative',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4 text-center tracking-tight',
        subtitle: 'text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 md:mb-14 text-center max-w-3xl mx-auto leading-relaxed',
        grid: 'relative overflow-hidden w-full',
        layout: 'carousel'
    },
    features6: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 overflow-hidden relative select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-12 sm:mb-16 text-center max-w-3xl mx-auto leading-relaxed',
        grid: 'space-y-6 sm:space-y-8 max-w-5xl mx-auto',
        layout: 'alternating'
    },
    features7: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 overflow-hidden relative select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-10 sm:mb-14 text-center max-w-3xl mx-auto leading-relaxed',
        grid: '',
        layout: 'ecosystem'
    },
    features8: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 overflow-hidden relative select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-12 sm:mb-16 text-center max-w-3xl mx-auto leading-relaxed',
        grid: '',
        layout: 'card-track'
    }
};

export default function Features({ settings }: FeaturesProps) {
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.features || {};
    const variant = sectionData.variant || 'features1';
    const config = FEATURES_VARIANTS[variant as keyof typeof FEATURES_VARIANTS] || FEATURES_VARIANTS.features1;

    const title = sectionData.title || 'Powerful Features';
    const subtitle = sectionData.subtitle || 'Everything your business needs in one integrated platform';
    const badgeLabel = sectionData.label || 'Features';
    const showIcons = sectionData.show_icons !== false;
    const columns = Number(sectionData.columns || (config.layout === 'cards' ? 2 : 3));
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const secondaryColor = colors.secondary || colors.primary;
    const accentColor = colors.accent || colors.primary;
    const featurePalette = [colors.primary, secondaryColor, accentColor];
    const [currentSlide, setCurrentSlide] = useState(0);
    const [activeTrackIndex, setActiveTrackIndex] = useState(0);
    const [trackProgress, setTrackProgress] = useState(0);
    const [isTrackPaused, setIsTrackPaused] = useState(false);
    const [slideWidth, setSlideWidth] = useState(344);
    const [isRTL, setIsRTL] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);

    useEffect(() => {
        const checkRTL = () => {
            if (typeof document !== 'undefined') {
                const dir = document.documentElement.dir || document.body.dir || 'ltr';
                setIsRTL(dir === 'rtl');
            }
        };

        const updateSlideWidth = () => {
            checkRTL();
            if (cardRef.current) {
                const style = window.getComputedStyle(cardRef.current);
                const marginRight = parseFloat(style.marginRight) || 0;
                const marginLeft = parseFloat(style.marginLeft) || 0;
                const gap = Math.max(marginRight, marginLeft);
                const width = cardRef.current.offsetWidth + gap;
                if (width > 0) {
                    setSlideWidth(width);
                }
            } else if (typeof window !== 'undefined') {
                if (window.innerWidth < 640) {
                    setSlideWidth(Math.min(window.innerWidth - 64, 320) + 16);
                } else {
                    setSlideWidth(344);
                }
            }
        };

        updateSlideWidth();
        window.addEventListener('resize', updateSlideWidth);
        const timer = setTimeout(updateSlideWidth, 100);
        return () => {
            window.removeEventListener('resize', updateSlideWidth);
            clearTimeout(timer);
        };
    }, []);

    const defaultFeatures = [
        { title: 'ERP Management', description: 'Complete enterprise resource planning', icon: 'Building2' },
        { title: 'Accounting', description: 'Advanced financial management', icon: 'Calculator' },
        { title: 'CRM System', description: 'Customer relationship management', icon: 'Users' }
    ];

    const features = sectionData.features?.length > 0 ? sectionData.features : defaultFeatures;
    const duplicatedFeatures = [...features, ...features];

    useEffect(() => {
        if (config.layout !== 'card-track' || !isVisible || features.length <= 1 || isTrackPaused) return;
        let rafId = 0;
        let lastTime = performance.now();
        const lapDurationMs = Math.max(14000, features.length * 2600);

        const tick = (now: number) => {
            const dt = now - lastTime;
            lastTime = now;
            setTrackProgress((prev) => {
                const delta = dt / lapDurationMs;
                const next = isRTL ? (prev - delta + 1) % 1 : (prev + delta) % 1;
                const prevSegment = Math.floor(prev * features.length) % features.length;
                const nextSegment = Math.floor(next * features.length) % features.length;
                if (nextSegment !== prevSegment) {
                    setActiveTrackIndex((curr) => (curr + 1) % features.length);
                }
                return next;
            });
            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [config.layout, isVisible, features.length, isRTL, isTrackPaused]);

    useEffect(() => {
        if (config.layout !== 'grid' || !isVisible || features.length <= 1 || isTrackPaused) return;
        const interval = setInterval(() => {
            setActiveTrackIndex((curr) => (curr + 1) % features.length);
        }, 3500);
        return () => clearInterval(interval);
    }, [config.layout, isVisible, features.length, isTrackPaused]);

    const safeTrackIndex = features.length > 0 ? activeTrackIndex % features.length : 0;

    const getRoundedRectPoint = (frac: number, x: number, y: number, w: number, h: number, r: number) => {
        const l1 = w - 2 * r;
        const l2 = h - 2 * r;
        const arc = (Math.PI / 2) * r;
        const perimeter = 2 * l1 + 2 * l2 + 4 * arc;
        let d = (((frac % 1) + 1) % 1) * perimeter;

        if (d <= l1) return { px: x + r + d, py: y };
        d -= l1;
        if (d <= arc) {
            const a = -Math.PI / 2 + d / r;
            return { px: x + w - r + r * Math.cos(a), py: y + r + r * Math.sin(a) };
        }
        d -= arc;
        if (d <= l2) return { px: x + w, py: y + r + d };
        d -= l2;
        if (d <= arc) {
            const a = d / r;
            return { px: x + w - r + r * Math.cos(a), py: y + h - r + r * Math.sin(a) };
        }
        d -= arc;
        if (d <= l1) return { px: x + w - r - d, py: y + h };
        d -= l1;
        if (d <= arc) {
            const a = Math.PI / 2 + d / r;
            return { px: x + r + r * Math.cos(a), py: y + h - r + r * Math.sin(a) };
        }
        d -= arc;
        if (d <= l2) return { px: x, py: y + h - r - d };
        d -= l2;
        const a = Math.PI + d / r;
        return { px: x + r + r * Math.cos(a), py: y + r + r * Math.sin(a) };
    };

    const renderFormattedTitle = () => {
        const words = title.trim().split(/\s+/);
        if (words.length <= 2) {
            return bgType === 'solid' ? (
                <span style={{ color: colors.primary }}>{title}</span>
            ) : (
                <span
                    className="bg-clip-text text-transparent"
                    style={{ backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${secondaryColor})` }}
                >
                    {title}
                </span>
            );
        }
        const splitIndex = Math.max(1, words.length - 2);
        const firstPart = words.slice(0, splitIndex).join(' ');
        const highlightPart = words.slice(splitIndex).join(' ');
        return (
            <>
                <span>{firstPart} </span>
                {bgType === 'solid' ? (
                    <span style={{ color: colors.primary }}>{highlightPart}</span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent"
                        style={{ backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${secondaryColor})` }}
                    >
                        {highlightPart}
                    </span>
                )}
            </>
        );
    };

    const renderSectionBadge = () => (
        <div className="flex justify-center mb-4">
            <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold border backdrop-blur-sm"
                style={{
                    backgroundColor: hexToRgba(colors.primary, 0.1),
                    borderColor: hexToRgba(colors.primary, 0.25),
                    color: colors.primary
                }}
            >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{badgeLabel}</span>
            </div>
        </div>
    );

    useEffect(() => {
        if (config.layout === 'carousel' && features.length > 1) {
            const interval = setInterval(() => {
                setCurrentSlide(prev => {
                    const next = prev + 1;
                    if (next >= features.length) {
                        setTimeout(() => setCurrentSlide(0), 500);
                        return next;
                    }
                    return next;
                });
            }, 4000);
            return () => clearInterval(interval);
        }
    }, [config.layout, features.length]);

    const getIcon = (iconName: string) => {
        const icons = { Building2, Calculator, Users, CreditCard, UserCheck, FolderOpen };
        return icons[iconName as keyof typeof icons] || Building2;
    };

    const renderFeature = (feature: any, index: number) => {
        const IconComponent = getIcon(feature.icon);

        if (config.layout === 'grid') {
            const itemColor = bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length];
            const isActive = index === safeTrackIndex;

            return (
                <div
                    key={index}
                    onClick={() => setActiveTrackIndex(index)}
                    onMouseEnter={() => setActiveTrackIndex(index)}
                    className={`group relative overflow-hidden rounded-2xl border p-5 sm:p-6 transition-all duration-500 cursor-pointer flex flex-col justify-between ${isActive
                        ? 'bg-white dark:bg-zinc-900 shadow-xl -translate-y-1.5'
                        : 'bg-white/80 dark:bg-zinc-900/70 border-gray-200/80 dark:border-zinc-800/80 shadow-xs hover:bg-white dark:hover:bg-zinc-900'
                        }`}
                    style={
                        isActive
                            ? {
                                borderColor: hexToRgba(itemColor, 0.55),
                                boxShadow: `0 18px 36px -14px ${hexToRgba(itemColor, 0.32)}`
                            }
                            : undefined
                    }
                >
                    <div
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'
                            }`}
                        style={{
                            background: `linear-gradient(135deg, ${hexToRgba(itemColor, 0.09)} 0%, transparent 65%)`
                        }}
                    />

                    <div className="relative z-10">
                        <div className="flex items-center justify-between gap-3 mb-4">
                            {showIcons ? (
                                <div
                                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                                    style={{
                                        background: isActive
                                            ? (bgType === 'gradient'
                                                ? `linear-gradient(135deg, ${itemColor}, ${secondaryColor})`
                                                : itemColor)
                                            : hexToRgba(itemColor, 0.12),
                                        color: isActive ? '#ffffff' : itemColor,
                                        transform: isActive ? 'scale(1.06)' : undefined
                                    }}
                                >
                                    <IconComponent className="h-5 w-5" />
                                </div>
                            ) : (
                                <div />
                            )}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-1.5 text-start">
                            {feature.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-start line-clamp-3">
                            {feature.description}
                        </p>
                    </div>

                    <div className="relative z-10 mt-5 h-1 w-full rounded-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ease-out ${isActive ? 'w-full' : 'w-0'
                                }`}
                            style={{ backgroundColor: itemColor }}
                        />
                    </div>
                </div>
            );
        }

        if (config.layout === 'list') {
            const itemColor = bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length];
            return (
                <div
                    key={index}
                    className="group relative overflow-hidden flex items-start gap-4 sm:gap-5 p-5 sm:p-6 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                    <span
                        className="absolute left-0 rtl:left-auto rtl:right-0 top-4 bottom-4 w-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ backgroundColor: itemColor }}
                    />
                    {showIcons && (
                        <div
                            className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                            style={{
                                backgroundColor: hexToRgba(itemColor, 0.12),
                                color: itemColor
                            }}
                        >
                            <IconComponent className="h-6 w-6" />
                        </div>
                    )}
                    <div className="min-w-0 flex-1 text-start">
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">{feature.title}</h3>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                    </div>
                </div>
            );
        }

        if (config.layout === 'cards') {
            const itemColor = bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length];
            return (
                <div
                    key={index}
                    className="group relative overflow-hidden bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                    <div
                        className="pointer-events-none -top-12 -right-12 absolute w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                        style={{ backgroundColor: itemColor }}
                    />
                    <div className="relative z-10">
                        {showIcons && (
                            <div
                                className="w-14 h-14 mb-5 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                                style={{
                                    backgroundColor: hexToRgba(itemColor, 0.12),
                                    color: itemColor
                                }}
                            >
                                <IconComponent className="h-6 w-6" />
                            </div>
                        )}
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2.5 text-start">{feature.title}</h3>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed text-start">{feature.description}</p>
                    </div>
                    <div
                        className="relative z-10 mt-6 h-1 w-10 group-hover:w-full rounded-full transition-all duration-500 ease-out"
                        style={{ backgroundColor: itemColor }}
                    />
                </div>
            );
        }

        if (config.layout === 'split') {
            const itemColor = bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length];
            return (
                <div
                    key={index}
                    className="group relative overflow-hidden flex items-start gap-4 p-5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                    {showIcons && (
                        <div
                            className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                            style={{
                                background: bgType === 'gradient'
                                    ? `linear-gradient(135deg, ${itemColor}, ${secondaryColor})`
                                    : itemColor,
                                color: '#ffffff'
                            }}
                        >
                            <IconComponent className="h-5 w-5" />
                        </div>
                    )}
                    <div className="min-w-0 flex-1 text-start">
                        <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 mb-1">{feature.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                </div>
            );
        }

        if (config.layout === 'alternating') {
            const isEven = index % 2 === 0;
            const itemColor = bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length];
            return (
                <div
                    key={index}
                    className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl p-6 sm:p-10 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                >
                    <div
                        className="pointer-events-none -top-14 -right-14 absolute w-44 h-44 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                        style={{ backgroundColor: itemColor }}
                    />

                    <div className={`relative z-10 grid lg:grid-cols-12 gap-8 sm:gap-10 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
                        <div className={`lg:col-span-7 space-y-4 text-start ${!isEven ? 'lg:col-start-6' : ''}`}>
                            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-gray-100">
                                {feature.title}
                            </h3>
                            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                                {feature.description}
                            </p>
                            <div
                                className="pt-2 h-1 w-12 group-hover:w-full rounded-full transition-all duration-500 ease-out"
                                style={{ backgroundColor: itemColor }}
                            />
                        </div>

                        <div className={`lg:col-span-5 ${!isEven ? 'lg:col-start-1' : ''}`}>
                            <div
                                className="relative overflow-hidden rounded-2xl p-7 sm:p-9 border shadow-sm flex flex-col items-center justify-center text-center backdrop-blur-md"
                                style={{
                                    borderColor: hexToRgba(itemColor, 0.22),
                                    background: `linear-gradient(135deg, ${hexToRgba(itemColor, 0.1)} 0%, ${hexToRgba(secondaryColor, 0.04)} 100%)`
                                }}
                            >
                                <div
                                    className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
                                    style={{
                                        backgroundImage: `radial-gradient(${hexToRgba(itemColor, 0.4)} 1px, transparent 1px)`,
                                        backgroundSize: '18px 18px'
                                    }}
                                />
                                {showIcons && (
                                    <div
                                        className="relative z-10 h-16 w-16 sm:h-20 sm:w-20 rounded-2xl sm:rounded-3xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 text-white"
                                        style={{
                                            background: bgType === 'gradient'
                                                ? `linear-gradient(135deg, ${itemColor}, ${secondaryColor})`
                                                : itemColor,
                                            boxShadow: `0 16px 32px -10px ${hexToRgba(itemColor, 0.45)}`
                                        }}
                                    >
                                        <IconComponent className="h-8 w-8 sm:h-10 sm:w-10" />
                                    </div>
                                )}
                                <div className="relative z-10 text-sm font-bold text-gray-900 dark:text-gray-100">
                                    {feature.title}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        if (config.layout === 'carousel') {
            const itemColor = bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length];
            return (
                <div
                    key={index}
                    ref={index === 0 ? cardRef : null}
                    className="flex-shrink-0 w-[calc(100vw-4rem)] max-w-[320px] sm:w-80 mr-4 rtl:mr-0 rtl:ml-4 sm:mr-6 sm:rtl:ml-6 group select-none"
                >
                    <div className="relative overflow-hidden bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl p-6 sm:p-7 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 hover:-translate-y-1.5 h-full flex flex-col justify-between">
                        <div
                            className="pointer-events-none -top-12 -right-12 absolute w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                            style={{ backgroundColor: itemColor }}
                        />
                        <div className="relative z-10">
                            {showIcons && (
                                <div
                                    className="w-12 h-12 sm:w-14 sm:h-14 mb-4 sm:mb-5 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                                    style={{
                                        backgroundColor: hexToRgba(itemColor, 0.12),
                                        color: itemColor
                                    }}
                                >
                                    <IconComponent className="h-6 w-6 sm:h-7 sm:w-7" />
                                </div>
                            )}
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 sm:mb-2.5 text-start">{feature.title}</h3>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5 text-start">{feature.description}</p>
                        </div>
                        <div className="relative z-10 w-10 h-1 rounded-full transition-all duration-500 ease-out group-hover:w-full" style={{ backgroundColor: itemColor }} />
                    </div>
                </div>
            );
        }

        return null;
    };

    if (config.layout === 'tabs' && features.length > 0) {
        return (
            <section id="features" ref={ref} className={config.section}>
                <div className={`${config.container} transition-opacity duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                    {renderSectionBadge()}
                    <h2 className={config.title}>{renderFormattedTitle()}</h2>
                    <p className={config.subtitle}>{subtitle}</p>

                    <div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto"
                        onMouseEnter={() => setIsTrackPaused(true)}
                        onMouseLeave={() => setIsTrackPaused(false)}
                    >
                        {features.map((feature: any, index: number) => {
                            const ItemIcon = getIcon(feature.icon);
                            const itemColor = bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length];
                            const isActive = index === safeTrackIndex;

                            return (
                                <div
                                    key={index}
                                    onClick={() => setActiveTrackIndex(index)}
                                    onMouseEnter={() => setActiveTrackIndex(index)}
                                    className={`group relative overflow-hidden rounded-2xl border p-5 sm:p-6 transition-all duration-500 cursor-pointer flex flex-col justify-between ${isActive
                                        ? 'bg-white dark:bg-zinc-900 shadow-xl -translate-y-1.5'
                                        : 'bg-white/80 dark:bg-zinc-900/70 border-gray-200/80 dark:border-zinc-800/80 shadow-xs hover:bg-white dark:hover:bg-zinc-900'
                                        }`}
                                    style={
                                        isActive
                                            ? {
                                                borderColor: hexToRgba(itemColor, 0.55),
                                                boxShadow: `0 18px 36px -14px ${hexToRgba(itemColor, 0.32)}`
                                            }
                                            : undefined
                                    }
                                >
                                    <div
                                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'
                                            }`}
                                        style={{
                                            background: `linear-gradient(135deg, ${hexToRgba(itemColor, 0.09)} 0%, transparent 65%)`
                                        }}
                                    />

                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between gap-3 mb-4">
                                            {showIcons ? (
                                                <div
                                                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                                                    style={{
                                                        background: isActive
                                                            ? (bgType === 'gradient'
                                                                ? `linear-gradient(135deg, ${itemColor}, ${secondaryColor})`
                                                                : itemColor)
                                                            : hexToRgba(itemColor, 0.12),
                                                        color: isActive ? '#ffffff' : itemColor,
                                                        transform: isActive ? 'scale(1.06)' : undefined
                                                    }}
                                                >
                                                    <ItemIcon className="h-5 w-5" />
                                                </div>
                                            ) : (
                                                <div />
                                            )}

                                            <span
                                                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold transition-colors duration-300"
                                                style={{
                                                    backgroundColor: hexToRgba(itemColor, isActive ? 0.16 : 0.08),
                                                    color: itemColor
                                                }}
                                            >
                                                {isActive && (
                                                    <span
                                                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                                                        style={{ backgroundColor: itemColor }}
                                                    />
                                                )}
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                        </div>

                                        <h3 className="text-base sm:text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-1.5 text-start">
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-start line-clamp-3">
                                            {feature.description}
                                        </p>
                                    </div>

                                    <div className="relative z-10 mt-5 h-1 w-full rounded-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ease-out ${isActive ? 'w-full' : 'w-0'
                                                }`}
                                            style={{ backgroundColor: itemColor }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        );
    }

    if (config.layout === 'ecosystem') {
        const companyName = settings?.company_name || 'ERPGo SaaS';
        const isDark = useIsDark(ref);
        const logoPath = getAdminSetting(isDark ? 'logo_light' : 'logo_dark');
        const hubLogoUrl = logoPath ? getImagePath(logoPath) : null;

        const totalFeatures = features.length;
        const viewBoxSize = 720;
        const centerCoord = viewBoxSize / 2;
        const hubRadius = 90;
        const innerOrbitRadius = 165;
        const outerOrbitRadius = 270;

        const dynamicEcosystemNodes = features.map((feature: any, index: number) => {
            const angleRad = -Math.PI / 2 + (2 * Math.PI * index) / Math.max(1, totalFeatures);
            const cosAngle = Math.cos(angleRad);
            const sinAngle = Math.sin(angleRad);

            return {
                feature,
                index,
                rayStartX: Math.round(centerCoord + hubRadius * cosAngle),
                rayStartY: Math.round(centerCoord + hubRadius * sinAngle),
                rayEndX: Math.round(centerCoord + (outerOrbitRadius - 35) * cosAngle),
                rayEndY: Math.round(centerCoord + (outerOrbitRadius - 35) * sinAngle),
                nodeDotX: Math.round(centerCoord + innerOrbitRadius * cosAngle),
                nodeDotY: Math.round(centerCoord + innerOrbitRadius * sinAngle),
                cardPercentX: Number((50 + 37.5 * cosAngle).toFixed(2)),
                cardPercentY: Number((50 + 37.5 * sinAngle).toFixed(2)),
                itemColor: bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length]
            };
        });

        return (
            <section id="features" ref={ref} className={config.section}>
                <style>{`
                    @keyframes feature-hub-breathe {
                        0%, 100% { transform: scale(1); filter: drop-shadow(0 10px 25px ${hexToRgba(colors.primary, 0.35)}); }
                        50% { transform: scale(1.04); filter: drop-shadow(0 18px 40px ${hexToRgba(colors.primary, 0.55)}); }
                    }
                    @keyframes feature-spoke-flow {
                        0% { stroke-dashoffset: 0; }
                        100% { stroke-dashoffset: -24; }
                    }
                    @keyframes feature-orbit-spin-cw {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                    @keyframes feature-orbit-spin-ccw {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(-360deg); }
                    }
                    @keyframes feature-dash-spin-cw {
                        0% { stroke-dashoffset: 0; }
                        100% { stroke-dashoffset: -360; }
                    }
                    @keyframes feature-dash-spin-ccw {
                        0% { stroke-dashoffset: 0; }
                        100% { stroke-dashoffset: 360; }
                    }
                    @keyframes feature-card-bob {
                        0%, 100% { transform: translate3d(0, 0, 0); }
                        50% { transform: translate3d(0, -6px, 0); }
                    }
                `}</style>
                <div className={`${config.container} transition-opacity duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                    {renderSectionBadge()}
                    <h2 className={config.title}>{renderFormattedTitle()}</h2>
                    <p className={config.subtitle}>{subtitle}</p>

                    <div className="hidden lg:flex relative w-full max-w-[760px] aspect-square items-center justify-center mx-auto my-4">
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 720 720" fill="none">
                            <g style={{ transformOrigin: '360px 360px', animation: 'feature-orbit-spin-cw 60s linear infinite' }}>
                                <circle
                                    cx="360"
                                    cy="360"
                                    r="270"
                                    stroke={hexToRgba(colors.primary, 0.35)}
                                    strokeWidth="1.5"
                                    strokeDasharray="4 6"
                                    style={{ animation: 'feature-dash-spin-cw 40s linear infinite' }}
                                />
                            </g>
                            <g style={{ transformOrigin: '360px 360px', animation: 'feature-orbit-spin-ccw 40s linear infinite' }}>
                                <circle
                                    cx="360"
                                    cy="360"
                                    r="165"
                                    stroke={hexToRgba(secondaryColor, 0.35)}
                                    strokeWidth="1.5"
                                    strokeDasharray="3 5"
                                    style={{ animation: 'feature-dash-spin-ccw 30s linear infinite' }}
                                />
                            </g>
                            <g style={{ transformOrigin: '360px 360px', animation: 'feature-orbit-spin-cw 28s linear infinite' }}>
                                <circle cx="630" cy="360" r="7" fill={colors.primary} opacity="0.35" />
                                <circle cx="630" cy="360" r="3.5" fill={colors.primary} />
                                <circle cx="90" cy="360" r="6" fill={secondaryColor} opacity="0.3" />
                                <circle cx="90" cy="360" r="3" fill={secondaryColor} />
                            </g>
                            <g style={{ transformOrigin: '360px 360px', animation: 'feature-orbit-spin-ccw 18s linear infinite' }}>
                                <circle cx="525" cy="360" r="6" fill={colors.primary} opacity="0.4" />
                                <circle cx="525" cy="360" r="3" fill={colors.primary} />
                                <circle cx="195" cy="360" r="5" fill={secondaryColor} opacity="0.3" />
                                <circle cx="195" cy="360" r="2.5" fill={secondaryColor} />
                            </g>
                            {dynamicEcosystemNodes.map((node: any) => (
                                <g key={node.index}>
                                    <line
                                        x1={node.rayStartX}
                                        y1={node.rayStartY}
                                        x2={node.rayEndX}
                                        y2={node.rayEndY}
                                        stroke={node.itemColor}
                                        strokeWidth="2"
                                        strokeDasharray="4 4"
                                        style={{ animation: 'feature-spoke-flow 1.5s linear infinite' }}
                                        opacity="0.85"
                                    />
                                    <circle cx={node.nodeDotX} cy={node.nodeDotY} r="4.5" fill={node.itemColor} />
                                    <circle cx={node.rayEndX} cy={node.rayEndY} r="3" fill={node.itemColor} opacity="0.85" />
                                </g>
                            ))}
                        </svg>

                        <div
                            className="relative z-20 w-44 h-44 md:w-48 md:h-48 rounded-full p-2 shadow-2xl transition-transform duration-300 hover:scale-105"
                            style={{
                                background: `linear-gradient(135deg, ${colors.primary}, ${secondaryColor})`,
                                boxShadow: `0 14px 35px -8px ${hexToRgba(colors.primary, 0.45)}`,
                                animation: 'feature-hub-breathe 4s ease-in-out infinite'
                            }}
                        >
                            <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 flex flex-col items-center justify-center p-3 text-center border-2 border-white/50 dark:border-zinc-800 shadow-inner">
                                {hubLogoUrl ? (
                                    <img src={hubLogoUrl} alt={companyName} className="h-10 w-auto max-w-[110px] object-contain" />
                                ) : (
                                    <div
                                        className="h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-md"
                                        style={{ background: `linear-gradient(135deg, ${colors.primary}, ${secondaryColor})` }}
                                    >
                                        <Sparkles className="h-6 w-6" />
                                    </div>
                                )}
                            </div>
                        </div>

                        {dynamicEcosystemNodes.map((node: any) => {
                            const NodeIcon = getIcon(node.feature.icon);
                            return (
                                <div
                                    key={node.index}
                                    className="absolute z-20 group w-[210px] xl:w-[240px] shrink-0"
                                    style={{
                                        left: `${node.cardPercentX}%`,
                                        top: `${node.cardPercentY}%`,
                                        transform: 'translate(-50%, -50%)'
                                    }}
                                >
                                    <div
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl border border-gray-200/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 shadow-md hover:shadow-xl transition-[transform,box-shadow] duration-300 hover:scale-105"
                                        style={{
                                            animation: `feature-card-bob ${5.5 + (node.index % 3) * 0.8}s ease-in-out infinite ${(node.index * 0.6).toFixed(1)}s`,
                                            willChange: 'transform'
                                        }}
                                    >
                                        {showIcons && (
                                            <div
                                                className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                                                style={{
                                                    backgroundColor: hexToRgba(node.itemColor, 0.14),
                                                    color: node.itemColor
                                                }}
                                            >
                                                <NodeIcon className="h-5 w-5" />
                                            </div>
                                        )}
                                        <div className="text-start min-w-0 flex-1">
                                            <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight">
                                                {node.feature.title}
                                            </h4>
                                            <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 leading-snug mt-0.5 line-clamp-2">
                                                {node.feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="lg:hidden w-full max-w-lg mx-auto space-y-6">
                        <div className="flex justify-center">
                            <div
                                className="w-36 h-36 rounded-full p-2 shadow-xl"
                                style={{
                                    background: `linear-gradient(135deg, ${colors.primary}, ${secondaryColor})`,
                                    animation: 'feature-hub-breathe 4s ease-in-out infinite'
                                }}
                            >
                                <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 flex flex-col items-center justify-center p-3 text-center">
                                    {hubLogoUrl ? (
                                        <img src={hubLogoUrl} alt={companyName} className="h-8 w-auto max-w-[90px] object-contain mb-1" />
                                    ) : (
                                        <Sparkles className="h-7 w-7 mb-1" style={{ color: colors.primary }} />
                                    )}
                                    <div className="text-xs font-black text-gray-900 dark:text-gray-100 truncate max-w-[100px]">{companyName}</div>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {dynamicEcosystemNodes.map((node: any) => {
                                const NodeIcon = getIcon(node.feature.icon);
                                return (
                                    <div
                                        key={node.index}
                                        className="flex items-center gap-3 p-3.5 rounded-2xl border border-gray-200/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 shadow-xs"
                                    >
                                        {showIcons && (
                                            <div
                                                className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
                                                style={{
                                                    backgroundColor: hexToRgba(node.itemColor, 0.14),
                                                    color: node.itemColor
                                                }}
                                            >
                                                <NodeIcon className="h-5 w-5" />
                                            </div>
                                        )}
                                        <div className="text-start min-w-0 flex-1">
                                            <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight">{node.feature.title}</h4>
                                            <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-snug mt-0.5 line-clamp-2">{node.feature.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (config.layout === 'card-track' && features.length > 0) {
        const trackX = 6;
        const trackY = 6;
        const trackW = 988;
        const trackH = 348;
        const trackR = 28;
        const trackPathD = `M ${trackX + trackR} ${trackY} H ${trackX + trackW - trackR} A ${trackR} ${trackR} 0 0 1 ${trackX + trackW} ${trackY + trackR} V ${trackY + trackH - trackR} A ${trackR} ${trackR} 0 0 1 ${trackX + trackW - trackR} ${trackY + trackH} H ${trackX + trackR} A ${trackR} ${trackR} 0 0 1 ${trackX} ${trackY + trackH - trackR} V ${trackY + trackR} A ${trackR} ${trackR} 0 0 1 ${trackX + trackR} ${trackY} Z`;
        const activeFeature = features[safeTrackIndex];
        const ActiveFeatureIcon = getIcon(activeFeature?.icon);
        const activeItemColor = bgType === 'solid' ? colors.primary : featurePalette[safeTrackIndex % featurePalette.length];
        const orbPt = getRoundedRectPoint(trackProgress, trackX, trackY, trackW, trackH, trackR);
        const dockColsClass =
            features.length <= 3
                ? 'grid-cols-1 sm:grid-cols-3'
                : features.length === 4
                    ? 'grid-cols-2 lg:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6';

        return (
            <section id="features" ref={ref} className={config.section}>
                <style>{`
                    @keyframes feature-orbit-spin-cw { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                    @keyframes feature-orbit-spin-ccw { 0% { transform: rotate(0deg); } 100% { transform: rotate(-360deg); } }
                    @keyframes feature-hub-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
                `}</style>
                <div className={`${config.container} transition-opacity duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                    {renderSectionBadge()}
                    <h2 className={config.title}>{renderFormattedTitle()}</h2>
                    <p className={config.subtitle}>{subtitle}</p>

                    <div className="space-y-6">
                        <div
                            onMouseEnter={() => setIsTrackPaused(true)}
                            onMouseLeave={() => setIsTrackPaused(false)}
                            className="relative mx-auto max-w-6xl"
                        >
                            <div
                                className="pointer-events-none absolute -inset-4 rounded-[2rem] blur-3xl opacity-25 transition-colors duration-700"
                                style={{
                                    background: bgType === 'gradient'
                                        ? `radial-gradient(ellipse at center, ${activeItemColor}, ${secondaryColor})`
                                        : activeItemColor
                                }}
                            />
                            <div className="relative overflow-hidden rounded-[1.75rem] border border-gray-200/90 dark:border-zinc-800/90 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-xl">
                                <div
                                    className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
                                    style={{
                                        backgroundImage: `radial-gradient(${hexToRgba(activeItemColor, 0.35)} 1px, transparent 1px)`,
                                        backgroundSize: '20px 20px'
                                    }}
                                />
                                <svg
                                    dir="ltr"
                                    viewBox="0 0 1000 360"
                                    preserveAspectRatio="none"
                                    className="pointer-events-none absolute inset-0 w-full h-full z-20"
                                    aria-hidden="true"
                                >
                                    <path d={trackPathD} fill="none" stroke={hexToRgba(activeItemColor, 0.14)} strokeWidth="1.5" />
                                    <path
                                        d={trackPathD}
                                        pathLength={100}
                                        fill="none"
                                        stroke={activeItemColor}
                                        strokeWidth="3.2"
                                        strokeLinecap="round"
                                        strokeDasharray="16 84"
                                        style={{
                                            strokeDashoffset: isRTL ? -(trackProgress * 100) : -(trackProgress * 100 - 16),
                                            filter: `drop-shadow(0 0 8px ${activeItemColor})`
                                        }}
                                    />
                                    <circle cx={orbPt.px} cy={orbPt.py} r="10" fill={hexToRgba(activeItemColor, 0.22)} />
                                    <circle cx={orbPt.px} cy={orbPt.py} r="6" fill={hexToRgba(activeItemColor, 0.45)} />
                                    <circle cx={orbPt.px} cy={orbPt.py} r="3.2" fill={activeItemColor} stroke="#ffffff" strokeWidth="1.5" />
                                </svg>

                                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-7 sm:p-10 lg:p-12">
                                    <div key={`stage-text-${safeTrackIndex}`} className="lg:col-span-7 text-start">
                                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 dark:text-gray-100 leading-[1.15] mb-4">
                                            {activeFeature?.title}
                                        </h3>
                                        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
                                            {activeFeature?.description}
                                        </p>
                                        {Array.isArray(activeFeature?.tags) && activeFeature.tags.filter(Boolean).length > 0 && (
                                            <div className="mt-5 flex flex-wrap items-center gap-2.5">
                                                {activeFeature.tags.filter(Boolean).map((tag: string, tagIdx: number) => (
                                                    <span
                                                        key={tagIdx}
                                                        className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium border bg-gray-50/90 dark:bg-zinc-950/60 border-gray-200/80 dark:border-zinc-800 text-gray-700 dark:text-gray-300"
                                                    >
                                                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: activeItemColor }} />
                                                        <span>{tag}</span>
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="lg:col-span-5 flex items-center justify-center">
                                        <div className="relative flex h-52 w-52 sm:h-60 sm:w-60 items-center justify-center">
                                            <div
                                                className="absolute inset-0 rounded-full border border-dashed"
                                                style={{
                                                    borderColor: hexToRgba(activeItemColor, 0.35),
                                                    animation: 'feature-orbit-spin-cw 22s linear infinite'
                                                }}
                                            >
                                                <span
                                                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full shadow-md"
                                                    style={{ backgroundColor: activeItemColor, boxShadow: `0 0 10px ${activeItemColor}` }}
                                                />
                                            </div>
                                            <div
                                                className="absolute inset-5 rounded-full border border-dashed"
                                                style={{
                                                    borderColor: hexToRgba(secondaryColor, 0.35),
                                                    animation: 'feature-orbit-spin-ccw 16s linear infinite'
                                                }}
                                            >
                                                <span
                                                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full shadow-md"
                                                    style={{ backgroundColor: secondaryColor, boxShadow: `0 0 8px ${secondaryColor}` }}
                                                />
                                            </div>
                                            <div
                                                className="absolute inset-8 rounded-full blur-2xl opacity-35 transition-colors duration-500"
                                                style={{ backgroundColor: activeItemColor }}
                                            />
                                            {showIcons && (
                                                <div
                                                    key={`stage-icon-${safeTrackIndex}`}
                                                    className="relative z-10 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-3xl text-white shadow-2xl"
                                                    style={{
                                                        background: bgType === 'gradient'
                                                            ? `linear-gradient(135deg, ${activeItemColor}, ${secondaryColor})`
                                                            : activeItemColor,
                                                        boxShadow: `0 22px 45px -10px ${hexToRgba(activeItemColor, 0.55)}`,
                                                        animation: 'feature-hub-breathe 4s ease-in-out infinite'
                                                    }}
                                                >
                                                    <ActiveFeatureIcon className="h-11 w-11 sm:h-12 sm:w-12" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={`mx-auto max-w-6xl grid ${dockColsClass} gap-3 sm:gap-4`}>
                            {features.map((feature: any, index: number) => {
                                const NodeIcon = getIcon(feature.icon);
                                const itemColor = bgType === 'solid' ? colors.primary : featurePalette[index % featurePalette.length];
                                const isActive = index === safeTrackIndex;
                                return (
                                    <button
                                        key={`feature-dock-${index}`}
                                        type="button"
                                        onClick={() => setActiveTrackIndex(index)}
                                        className={`group relative overflow-hidden rounded-2xl border p-4 text-start transition-all duration-300 cursor-pointer flex flex-col justify-between ${isActive
                                            ? 'bg-white dark:bg-zinc-900 border-gray-300 dark:border-zinc-700 shadow-lg -translate-y-1'
                                            : 'bg-white/75 dark:bg-zinc-900/55 border-gray-200/80 dark:border-zinc-800/80 hover:bg-white dark:hover:bg-zinc-900/85'
                                            }`}
                                        style={
                                            isActive
                                                ? {
                                                    borderColor: hexToRgba(itemColor, 0.55),
                                                    boxShadow: `0 16px 32px -14px ${hexToRgba(itemColor, 0.3)}`
                                                }
                                                : undefined
                                        }
                                    >
                                        {showIcons && (
                                            <div
                                                className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                                                style={{
                                                    backgroundColor: isActive ? itemColor : hexToRgba(itemColor, 0.14),
                                                    color: isActive ? '#ffffff' : itemColor
                                                }}
                                            >
                                                <NodeIcon className="h-5 w-5" />
                                            </div>
                                        )}
                                        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-snug line-clamp-2">
                                            {feature.title}
                                        </h4>
                                        <div
                                            className={`absolute bottom-0 start-0 h-1 transition-all duration-500 rounded-full ${isActive ? 'w-full' : 'w-0 group-hover:w-1/2'
                                                }`}
                                            style={{ backgroundColor: itemColor }}
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (config.layout === 'split') {
        return (
            <section ref={ref} className={config.section}>
                <div
                    className={`${config.container} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                >
                    <div className={config.grid}>
                        <div className="text-start">
                            <div
                                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold border backdrop-blur-sm mb-4"
                                style={{
                                    backgroundColor: hexToRgba(colors.primary, 0.1),
                                    borderColor: hexToRgba(colors.primary, 0.25),
                                    color: colors.primary
                                }}
                            >
                                <Sparkles className="h-3.5 w-3.5" />
                                <span>{badgeLabel}</span>
                            </div>
                            <h2 className={config.title}>{renderFormattedTitle()}</h2>
                            <p className={config.subtitle}>{subtitle}</p>
                        </div>
                        <div className="space-y-4">
                            {features.map((feature: any, index: number) => renderFeature(feature, index))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (config.layout === 'carousel') {
        const nextSlide = () => {
            setCurrentSlide(prev => {
                const next = prev + 1;
                if (next >= features.length) {
                    setTimeout(() => setCurrentSlide(0), 500);
                    return next;
                }
                return next;
            });
        };

        const prevSlide = () => {
            setCurrentSlide(prev => {
                if (prev === 0) {
                    setCurrentSlide(features.length);
                    setTimeout(() => setCurrentSlide(features.length - 1), 50);
                    return features.length - 1;
                }
                return prev - 1;
            });
        };

        const handleTouchStart = (e: React.TouchEvent) => {
            setTouchEnd(null);
            setTouchStart(e.targetTouches[0].clientX);
        };

        const handleTouchMove = (e: React.TouchEvent) => {
            setTouchEnd(e.targetTouches[0].clientX);
        };

        const handleTouchEnd = () => {
            if (!touchStart || !touchEnd) return;
            const distance = touchStart - touchEnd;
            if (distance > 50) {
                if (isRTL) prevSlide(); else nextSlide();
            } else if (distance < -50) {
                if (isRTL) nextSlide(); else prevSlide();
            }
        };

        return (
            <section ref={ref} className={config.section}>
                <div
                    className={`${config.container} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                >
                    {renderSectionBadge()}
                    <h2 className={config.title}>{renderFormattedTitle()}</h2>
                    <p className={config.subtitle}>{subtitle}</p>
                    <div
                        className="relative"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <div className={config.grid}>
                            <div
                                className={`flex transition-transform duration-500 ease-in-out mb-5 ${currentSlide >= features.length ? 'transition-none' : ''}`}
                                style={{ transform: `translateX(${isRTL ? currentSlide * slideWidth : -currentSlide * slideWidth}px)` }}
                            >
                                {duplicatedFeatures.map((feature: any, index: number) => renderFeature(feature, index))}
                            </div>
                        </div>
                        <button
                            onClick={prevSlide}
                            aria-label="Previous slide"
                            className={`hidden sm:flex absolute top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 items-center justify-center rounded-full shadow-lg transition-all hover:scale-110 border bg-white/95 dark:bg-zinc-800/95 text-gray-800 dark:text-gray-200 border-gray-200/80 dark:border-zinc-700/80 ${isRTL ? 'right-[-8px] lg:right-[-20px] left-auto' : 'left-[-8px] lg:left-[-20px] right-auto'
                                }`}
                        >
                            <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                        </button>
                        <button
                            onClick={nextSlide}
                            aria-label="Next slide"
                            className={`hidden sm:flex absolute top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 items-center justify-center rounded-full shadow-lg transition-all hover:scale-110 border bg-white/95 dark:bg-zinc-800/95 text-gray-800 dark:text-gray-200 border-gray-200/80 dark:border-zinc-700/80 ${isRTL ? 'left-[-8px] lg:left-[-20px] right-auto' : 'right-[-8px] lg:right-[-20px] left-auto'
                                }`}
                        >
                            <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                        </button>
                        <div className="flex items-center justify-center mt-6 sm:mt-8 space-x-3 rtl:space-x-reverse">
                            <button
                                onClick={prevSlide}
                                aria-label="Previous slide mobile"
                                className="sm:hidden w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-200 shadow-md border border-gray-200 dark:border-zinc-700"
                            >
                                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                            </button>
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                {features.map((_: any, index: number) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        aria-label={`Go to slide ${index + 1}`}
                                        className={`h-2.5 rounded-full transition-all duration-300 ${currentSlide === index ? 'w-7' : 'w-2.5 hover:scale-110'
                                            }`}
                                        style={{ backgroundColor: currentSlide === index ? colors.primary : '#d1d5db' }}
                                    />
                                ))}
                            </div>
                            <button
                                onClick={nextSlide}
                                aria-label="Next slide mobile"
                                className="sm:hidden w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-200 shadow-md border border-gray-200 dark:border-zinc-700"
                            >
                                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    const resolvedGridClass =
        config.layout === 'grid' || config.layout === 'cards'
            ? `grid grid-cols-1 ${columns >= 2 ? 'sm:grid-cols-2' : ''} ${columns >= 3 ? 'lg:grid-cols-3' : ''} ${columns >= 4 ? 'xl:grid-cols-4' : ''} gap-6 sm:gap-8`
            : config.grid;

    return (
        <section ref={ref} className={config.section}>
            <div
                className={`${config.container} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
            >
                {renderSectionBadge()}
                <h2 className={config.title}>{renderFormattedTitle()}</h2>
                <p className={config.subtitle}>{subtitle}</p>
                <div
                    className={resolvedGridClass}
                    onMouseEnter={config.layout === 'grid' ? () => setIsTrackPaused(true) : undefined}
                    onMouseLeave={config.layout === 'grid' ? () => setIsTrackPaused(false) : undefined}
                >
                    {features.map((feature: any, index: number) => renderFeature(feature, index))}
                </div>
            </div>
        </section>
    );
}
