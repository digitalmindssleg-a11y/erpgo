import { Award, Globe, Sparkles, Users } from 'lucide-react';
import { hexToRgba, useScrollAnimation } from './utils';

interface StatsProps {
    settings?: any;
}

const STATS_VARIANTS = {
    stats1: {
        section: 'py-12 sm:py-16 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        statValue: 'text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none text-white',
        statLabel: 'text-xs sm:text-sm font-semibold tracking-wide text-white/85',
        layout: 'colored'
    },
    stats2: {
        section: 'bg-transparent py-10 sm:py-14 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        statValue: 'text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none',
        statLabel: 'text-xs sm:text-sm font-semibold tracking-wide text-gray-600 dark:text-gray-300',
        layout: 'cards'
    },
    stats3: {
        section: 'bg-transparent py-10 sm:py-14 relative overflow-hidden',
        container: 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        statValue: 'text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none',
        statLabel: 'text-xs sm:text-sm font-semibold tracking-wide text-gray-600 dark:text-gray-300',
        layout: 'minimal'
    },
    stats4: {
        section: 'bg-transparent py-10 sm:py-14 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        statValue: 'text-2xl sm:text-3xl font-black tracking-tight leading-none',
        statLabel: 'text-xs sm:text-sm font-semibold tracking-wide text-gray-700 dark:text-gray-200',
        layout: 'circular'
    },
    stats5: {
        section: 'py-12 sm:py-16 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        statValue: 'text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none text-white',
        statLabel: 'text-xs sm:text-sm font-semibold tracking-wide text-white/90',
        layout: 'gradient'
    }
};

export default function Stats({ settings }: StatsProps) {
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.stats || {};
    const variant = sectionData.variant || 'stats1';
    const config = STATS_VARIANTS[variant as keyof typeof STATS_VARIANTS] || STATS_VARIANTS.stats1;

    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';

    const defaultStats = [
        { label: 'Businesses Trust Us', value: '20,000+' },
        { label: 'Uptime Guarantee', value: '99.9%' },
        { label: 'Customer Support', value: '24/7' },
        { label: 'Countries Worldwide', value: '70+' }
    ];

    const stats = sectionData.stats?.length > 0 ? sectionData.stats : defaultStats;
    const statIcons = [Users, Globe, Award, Sparkles];
    const statColors = [colors.primary, colors.secondary || colors.primary, colors.accent || colors.primary, colors.primary];

    const count = stats.length;
    const gridCols =
        count === 1
            ? 'grid-cols-1 max-w-md'
            : count === 2
                ? 'sm:grid-cols-2 max-w-2xl'
                : count === 3
                    ? 'grid-cols-2 md:grid-cols-3 max-w-5xl'
                    : 'grid-cols-2 lg:grid-cols-4 max-w-6xl';

    const getBackgroundStyle = () => {
        if (config.layout === 'colored') {
            return { backgroundColor: colors.primary };
        }
        if (config.layout === 'gradient') {
            return { background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary}, ${colors.accent})` };
        }
        return {};
    };

    const renderStat = (stat: any, index: number) => {
        const IconComponent = statIcons[index % statIcons.length];
        const currentColor = bgType === 'solid' ? colors.primary : statColors[index % statColors.length];

        if (config.layout === 'cards') {
            return (
                <div
                    key={index}
                    className={`transition-opacity duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                >
                    <div
                        className="h-full"
                        style={{
                            animation: `landing-stat-float 6s ease-in-out infinite ${index * 1.2}s`,
                            willChange: 'transform'
                        }}
                    >
                        <div className="group relative h-full overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-gray-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 shadow-sm hover:shadow-xl hover:border-gray-300 dark:hover:border-zinc-700 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-2">
                            {bgType === 'gradient' && (
                                <>
                                    <div
                                        className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-xl"
                                        style={{
                                            background: `radial-gradient(circle at center, ${hexToRgba(currentColor, 0.25)} 0%, transparent 70%)`
                                        }}
                                    />
                                    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                                        <div
                                            className="w-1/2 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white/25 dark:via-white/10 to-transparent skew-x-12"
                                            style={{ animation: `landing-stat-shimmer 3s ease-in-out infinite ${index * 0.8}s` }}
                                        />
                                    </div>
                                </>
                            )}

                            <div className="flex items-center justify-between mb-4 sm:mb-5">
                                <div
                                    className="p-2.5 rounded-xl sm:rounded-2xl transition-transform duration-300 ease-out group-hover:scale-110"
                                    style={{
                                        backgroundColor: hexToRgba(currentColor, 0.14),
                                        color: currentColor
                                    }}
                                >
                                    <IconComponent className="h-5 w-5" />
                                </div>
                            </div>

                            <div className="space-y-1 sm:space-y-1.5 text-start">
                                <div className={config.statValue}>
                                    {bgType === 'solid' ? (
                                        <span
                                            className="inline-block transition-transform duration-300 ease-out group-hover:scale-105 origin-left rtl:origin-right"
                                            style={{ color: colors.primary }}
                                        >
                                            {stat.value}
                                        </span>
                                    ) : (
                                        <span
                                            className="bg-clip-text text-transparent inline-block transition-transform duration-300 ease-out group-hover:scale-105 origin-left rtl:origin-right"
                                            style={{
                                                backgroundImage: `linear-gradient(135deg, ${currentColor}, ${colors.secondary || currentColor})`
                                            }}
                                        >
                                            {stat.value}
                                        </span>
                                    )}
                                </div>
                                <div className={`${config.statLabel} truncate block`}>{stat.label}</div>
                            </div>

                            <div className="mt-3.5 sm:mt-4 h-1 w-12 sm:w-16 rounded-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
                                <div
                                    className="h-full rounded-full transition-all duration-500 ease-out group-hover:w-full w-3/5 origin-left rtl:origin-right"
                                    style={{ backgroundColor: currentColor }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        if (config.layout === 'minimal') {
            return (
                <div
                    key={index}
                    className={`transition-opacity duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                >
                    <div className="group text-center p-5 sm:p-6 rounded-2xl sm:rounded-3xl transition-[transform,background-color] duration-300 ease-out hover:bg-white/75 dark:hover:bg-zinc-900/60 hover:-translate-y-1.5">
                        <div
                            className="inline-flex p-2.5 rounded-xl mb-4 transition-transform duration-300 ease-out group-hover:scale-110"
                            style={{
                                backgroundColor: hexToRgba(currentColor, 0.12),
                                color: currentColor
                            }}
                        >
                            <IconComponent className="h-5 w-5" />
                        </div>
                        <div className={`${config.statValue} mb-1.5 transition-transform duration-300 ease-out group-hover:scale-105`}>
                            {bgType === 'solid' ? (
                                <span style={{ color: colors.primary }}>{stat.value}</span>
                            ) : (
                                <span
                                    className="bg-clip-text text-transparent"
                                    style={{ backgroundImage: `linear-gradient(135deg, ${currentColor}, ${colors.secondary || currentColor})` }}
                                >
                                    {stat.value}
                                </span>
                            )}
                        </div>
                        <div className={config.statLabel}>{stat.label}</div>
                        <div
                            className="mt-3.5 h-1 w-10 group-hover:w-16 mx-auto rounded-full transition-all duration-500 ease-out"
                            style={{ backgroundColor: currentColor }}
                        />
                    </div>
                </div>
            );
        }

        if (config.layout === 'circular') {
            return (
                <div
                    key={index}
                    className={`transition-opacity duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                >
                    <div
                        style={{
                            animation: `landing-stat-float 6s ease-in-out infinite ${index * 1.2}s`,
                            willChange: 'transform'
                        }}
                    >
                        <div className="group text-center transition-transform duration-300 ease-out hover:-translate-y-1.5">
                            <div className="relative w-36 h-36 sm:w-40 sm:h-40 mx-auto mb-5">
                                <div
                                    className="absolute inset-0 rounded-full p-[2.5px] transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:scale-105"
                                    style={{
                                        background: `conic-gradient(from 0deg, ${currentColor}, ${hexToRgba(currentColor, 0.15)}, ${colors.secondary || currentColor}, ${hexToRgba(currentColor, 0.15)}, ${currentColor})`,
                                        boxShadow: `0 12px 30px -10px ${hexToRgba(currentColor, 0.32)}`
                                    }}
                                >
                                    <div className="w-full h-full rounded-full bg-white/95 dark:bg-zinc-900/95" />
                                </div>

                                <div className="absolute inset-2.5 rounded-full flex flex-col items-center justify-center gap-2 bg-white/95 dark:bg-zinc-900/95 border border-gray-100 dark:border-zinc-800/80 shadow-inner">
                                    <div
                                        className="p-2 rounded-full transition-transform duration-300 ease-out group-hover:scale-110"
                                        style={{
                                            backgroundColor: hexToRgba(currentColor, 0.12),
                                            color: currentColor
                                        }}
                                    >
                                        <IconComponent className="h-4 w-4" />
                                    </div>
                                    <div className={config.statValue}>
                                        {bgType === 'solid' ? (
                                            <span style={{ color: colors.primary }}>{stat.value}</span>
                                        ) : (
                                            <span
                                                className="bg-clip-text text-transparent"
                                                style={{ backgroundImage: `linear-gradient(135deg, ${currentColor}, ${colors.secondary || currentColor})` }}
                                            >
                                                {stat.value}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className={config.statLabel}>{stat.label}</div>
                            <div className="mt-3 h-1 w-12 mx-auto rounded-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
                                <div
                                    className="h-full rounded-full transition-all duration-500 ease-out w-3/5 group-hover:w-full origin-left rtl:origin-right"
                                    style={{ backgroundColor: currentColor }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        // colored / gradient
        return (
            <div
                key={index}
                className={`transition-opacity duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                style={{ transitionDelay: `${index * 80}ms` }}
            >
                <div
                    className="h-full"
                    style={{
                        animation: `landing-stat-float 6s ease-in-out infinite ${index * 1.2}s`,
                        willChange: 'transform'
                    }}
                >
                    <div className="group relative h-full overflow-hidden p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/12 backdrop-blur-md border border-white/20 text-start transition-[transform,background-color] duration-300 ease-out hover:-translate-y-2 hover:bg-white/18">
                        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                            <div
                                className="w-1/2 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                                style={{ animation: `landing-stat-shimmer 3s ease-in-out infinite ${index * 0.8}s` }}
                            />
                        </div>
                        <div className="flex items-center justify-between mb-4 sm:mb-5">
                            <div className="p-2.5 rounded-xl sm:rounded-2xl bg-white/15 text-white transition-transform duration-300 ease-out group-hover:scale-110">
                                <IconComponent className="h-5 w-5" />
                            </div>
                        </div>
                        <div className="space-y-1 sm:space-y-1.5">
                            <div className={`${config.statValue} transition-transform duration-300 ease-out group-hover:scale-105 origin-left rtl:origin-right`}>
                                {stat.value}
                            </div>
                            <div className={`${config.statLabel} truncate block`}>{stat.label}</div>
                        </div>
                        <div className="mt-3.5 sm:mt-4 h-1 w-12 sm:w-16 rounded-full overflow-hidden bg-white/20">
                            <div className="h-full rounded-full bg-white transition-all duration-500 ease-out group-hover:w-full w-3/5 origin-left rtl:origin-right" />
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section id="stats" ref={ref} className={`${config.section} select-none`} style={getBackgroundStyle()}>
            <style>{`
                @keyframes landing-stat-float {
                    0%, 100% { transform: translate3d(0, 0, 0); }
                    50% { transform: translate3d(0, -7px, 0); }
                }
                @keyframes landing-stat-shimmer {
                    0% { transform: translate3d(-150%, 0, 0); }
                    50%, 100% { transform: translate3d(250%, 0, 0); }
                }
            `}</style>
            <div className={config.container}>
                <div className={`grid gap-3.5 sm:gap-6 mx-auto ${gridCols}`}>
                    {stats.map((stat: any, index: number) => renderStat(stat, index))}
                </div>
            </div>
        </section>
    );
}
