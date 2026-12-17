import { useState, useEffect, useRef } from 'react';
import {
    Building2,
    Calculator,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    CreditCard,
    FolderOpen,
    ShieldCheck,
    Sparkles,
    TrendingUp,
    UserCheck,
    Users,
    Zap,
} from 'lucide-react';
import { hexToRgba, useScrollAnimation } from './utils';

interface BenefitsProps {
    settings?: any;
}

const BENEFITS_VARIANTS = {
    benefits1: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        layout: 'accordion'
    },
    benefits2: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        layout: 'cards'
    },
    benefits3: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        layout: 'list'
    },
    benefits4: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        layout: 'timeline'
    },
    benefits5: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        layout: 'tabs'
    },
    benefits6: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-x-clip select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        layout: 'split'
    }
};

export default function Benefits({ settings }: BenefitsProps) {
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.benefits || {};
    const variant = sectionData.variant || 'benefits1';
    const config = BENEFITS_VARIANTS[variant as keyof typeof BENEFITS_VARIANTS] || BENEFITS_VARIANTS.benefits1;

    const title = sectionData.title || 'Why Choose ERPGo SaaS?';
    const subtitle = sectionData.subtitle || '';
    const badgeLabel = sectionData.label || 'Benefits';
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const secondaryColor = colors.secondary || colors.primary;
    const accentColor = colors.accent || colors.primary;
    const benefitPalette = [colors.primary, secondaryColor, accentColor];

    const [openAccordion, setOpenAccordion] = useState(0);
    const [activeTab, setActiveTab] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const splitGridRef = useRef<HTMLDivElement | null>(null);
    const splitCardRef = useRef<HTMLDivElement | null>(null);
    const splitRightRef = useRef<HTMLDivElement | null>(null);

    const defaultBenefits = [
        { title: 'Unified Business Ecosystem', description: 'Breakdown silos between your business functions. Our integrated modules for HRM, Accounting, CRM, Projects, and POS work in perfect harmony to provide a unified data source for your entire enterprise.' },
        { title: 'Strategic Human Resource Management', description: 'Transform your workforce management. Efficiently handle recruitment, onboarding, and attendance while ensuring compliant payroll processing. Empower your team with self-service portals and performance tracking.' },
        { title: 'Professional Financial Precision', description: 'Ensure absolute accuracy with our robust accounting system. Automate billing cycles, reconcile bank transactions, and manage assets with enterprise-grade precision, providing a crystal-clear view of your financial health.' },
        { title: 'Dynamic Project & Task Mastery', description: 'Deliver projects on time and within budget. Visualize complex workflows with Kanban boards and Gantt charts, enabling seamless collaboration. Track milestones and allocate resources effectively for maximum productivity.' },
        { title: 'Integrated Sales & CRM Growth Engine', description: 'Supercharge your revenue streams. Track every customer interaction, manage sales pipelines with ease, and streamline retail operations with our lightning-fast POS system to close deals faster.' },
        { title: 'Comprehensive Reporting & Analytics', description: 'Make informed decisions with real-time insights at your fingertips. Generate detailed reports across finance, sales, and operations. Visualize performance trends through intuitive charts to drive strategic growth.' }
    ];

    const benefits = sectionData.benefits?.length > 0 ? sectionData.benefits : defaultBenefits;
    const safeTab = benefits.length > 0 ? activeTab % benefits.length : 0;

    useEffect(() => {
        if (config.layout !== 'split' || !isVisible || benefits.length <= 1 || isPaused) return;
        const interval = setInterval(() => {
            setActiveTab((prev) => (prev + 1) % benefits.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [config.layout, isVisible, benefits.length, isPaused]);

    useEffect(() => {
        if (config.layout !== 'split') return;
        const previewRoot = ref.current?.closest('[data-landing-preview="true"]') as HTMLElement | null;
        if (!previewRoot) return;

        const updatePreviewSticky = () => {
            const grid = splitGridRef.current;
            const card = splitCardRef.current;
            const right = splitRightRef.current;
            if (!grid || !card || !right) return;

            if (previewRoot.getAttribute('data-preview-device') === 'mobile') {
                card.style.transform = '';
                return;
            }

            let gridTop = 0;
            let el: HTMLElement | null = grid;
            while (el && el !== previewRoot) {
                gridTop += el.offsetTop;
                el = el.offsetParent as HTMLElement | null;
            }

            const stickyTop = parseFloat(previewRoot.style.getPropertyValue('--preview-sticky-top') || '0');
            const desiredOffset = Math.max(0, stickyTop + 96 - gridTop);
            const maxOffset = Math.max(0, right.offsetHeight - card.offsetHeight);
            const clampedOffset = Math.min(desiredOffset, maxOffset);
            card.style.transform = `translate3d(0, ${clampedOffset}px, 0)`;
        };

        updatePreviewSticky();
        const observer = new MutationObserver(updatePreviewSticky);
        observer.observe(previewRoot, {
            attributes: true,
            attributeFilter: ['style', 'data-preview-device'],
        });
        window.addEventListener('resize', updatePreviewSticky, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', updatePreviewSticky);
            if (splitCardRef.current) {
                splitCardRef.current.style.transform = '';
            }
        };
    }, [config.layout, benefits.length]);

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

    const getIcon = (iconName?: string) => {
        const icons = {
            CheckCircle2,
            Building2,
            Calculator,
            Users,
            CreditCard,
            UserCheck,
            FolderOpen,
            ShieldCheck,
            TrendingUp,
            Zap,
        };
        return icons[iconName as keyof typeof icons] || CheckCircle2;
    };

    const renderAccordion = () => (
        <div className="space-y-3.5">
            {benefits.map((benefit: any, index: number) => {
                const IconComponent = getIcon(benefit.icon);
                const itemColor = bgType === 'solid' ? colors.primary : benefitPalette[index % benefitPalette.length];
                const isOpen = openAccordion === index;
                return (
                    <div
                        key={index}
                        className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300"
                        style={isOpen ? { borderColor: hexToRgba(itemColor, 0.45) } : undefined}
                    >
                        <button
                            type="button"
                            onClick={() => setOpenAccordion(isOpen ? -1 : index)}
                            className="w-full px-5 sm:px-6 py-4 text-start flex items-center justify-between gap-4 hover:bg-gray-50/60 dark:hover:bg-zinc-800/40 transition-colors cursor-pointer"
                            style={{ backgroundColor: isOpen ? hexToRgba(itemColor, 0.04) : 'transparent' }}
                        >
                            <div className="flex items-center gap-3.5 min-w-0">
                                <div
                                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                                    style={{
                                        backgroundColor: isOpen ? itemColor : hexToRgba(itemColor, 0.12),
                                        color: isOpen ? '#ffffff' : itemColor
                                    }}
                                >
                                    <IconComponent className="h-4 w-4" />
                                </div>
                                <span className="font-bold text-gray-900 dark:text-gray-100 text-base sm:text-lg">{benefit.title}</span>
                            </div>
                            <ChevronDown
                                className={`h-5 w-5 text-gray-400 dark:text-gray-500 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                                style={{ color: isOpen ? itemColor : undefined }}
                            />
                        </button>
                        {isOpen && (
                            <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-gray-100 dark:border-zinc-800/80 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed text-start">
                                {benefit.description}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );

    const renderCards = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {benefits.map((benefit: any, index: number) => {
                const IconComponent = getIcon(benefit.icon);
                const itemColor = bgType === 'solid' ? colors.primary : benefitPalette[index % benefitPalette.length];
                return (
                    <div
                        key={index}
                        className="group relative overflow-hidden bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                    >
                        <div
                            className="pointer-events-none -top-12 -right-12 absolute w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                            style={{ backgroundColor: itemColor }}
                        />
                        <div className="relative z-10">
                            <div
                                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl mb-5 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                                style={{
                                    backgroundColor: hexToRgba(itemColor, 0.12),
                                    color: itemColor
                                }}
                            >
                                <IconComponent className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2.5 text-start">{benefit.title}</h3>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed text-start">{benefit.description}</p>
                        </div>
                        <div
                            className="relative z-10 mt-6 h-1 w-10 group-hover:w-full rounded-full transition-all duration-500 ease-out"
                            style={{ backgroundColor: itemColor }}
                        />
                    </div>
                );
            })}
        </div>
    );

    const renderList = () => (
        <div className="space-y-4">
            {benefits.map((benefit: any, index: number) => {
                const IconComponent = getIcon(benefit.icon);
                const itemColor = bgType === 'solid' ? colors.primary : benefitPalette[index % benefitPalette.length];
                return (
                    <div
                        key={index}
                        className="group relative overflow-hidden flex items-start gap-4 sm:gap-5 p-5 sm:p-6 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <div
                            className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-110"
                            style={{
                                background: bgType === 'gradient'
                                    ? `linear-gradient(135deg, ${itemColor}, ${secondaryColor})`
                                    : itemColor
                            }}
                        >
                            <IconComponent className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1 text-start">
                            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100 mb-1.5">{benefit.title}</h3>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{benefit.description}</p>
                            <div
                                className="mt-4 h-1 w-10 group-hover:w-full rounded-full transition-all duration-500 ease-out"
                                style={{ backgroundColor: itemColor }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );

    const renderTimeline = () => (
        <div className="relative">
            <div
                className="absolute left-6 sm:left-7 rtl:left-auto rtl:right-6 sm:rtl:right-7 top-4 bottom-4 w-0.5 rounded-full"
                style={{
                    background: bgType === 'gradient'
                        ? `linear-gradient(180deg, ${colors.primary}, ${secondaryColor}, ${accentColor})`
                        : hexToRgba(colors.primary, 0.35)
                }}
            />
            <div className="space-y-6">
                {benefits.map((benefit: any, index: number) => {
                    const IconComponent = getIcon(benefit.icon);
                    const itemColor = bgType === 'solid' ? colors.primary : benefitPalette[index % benefitPalette.length];
                    return (
                        <div key={index} className="relative flex items-start gap-5 sm:gap-6 group">
                            <div
                                className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110 z-10"
                                style={{
                                    background: bgType === 'gradient'
                                        ? `linear-gradient(135deg, ${itemColor}, ${secondaryColor})`
                                        : itemColor,
                                    boxShadow: `0 10px 24px -8px ${hexToRgba(itemColor, 0.45)}`
                                }}
                            >
                                <IconComponent className="h-6 w-6" />
                            </div>
                            <div className="flex-1 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 p-6 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 group-hover:-translate-y-0.5 text-start">
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">{benefit.title}</h3>
                                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{benefit.description}</p>
                                <div
                                    className="mt-4 h-1 w-10 group-hover:w-full rounded-full transition-all duration-500 ease-out"
                                    style={{ backgroundColor: itemColor }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );

    const renderTabs = () => {
        const activeBenefit = benefits[safeTab];
        const ActiveIcon = getIcon(activeBenefit?.icon);
        const activeColor = bgType === 'solid' ? colors.primary : benefitPalette[safeTab % benefitPalette.length];

        return (
            <div className="space-y-7">
                <div className="relative z-10 w-full flex flex-wrap items-center justify-center gap-2 sm:gap-3 select-none">
                    {benefits.map((benefit: any, index: number) => {
                        const tabColor = bgType === 'solid' ? colors.primary : benefitPalette[index % benefitPalette.length];
                        const isActive = safeTab === index;
                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setActiveTab(index)}
                                className={`relative px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                                    isActive
                                        ? 'text-white shadow-md scale-105'
                                        : 'border border-gray-200/90 dark:border-zinc-700/80 bg-white/90 dark:bg-zinc-800/80 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-700/80 shadow-2xs'
                                }`}
                                style={
                                    isActive
                                        ? {
                                              background: bgType === 'gradient'
                                                  ? `linear-gradient(135deg, ${tabColor}, ${secondaryColor})`
                                                  : tabColor,
                                              boxShadow: `0 8px 20px -6px ${hexToRgba(tabColor, 0.45)}`
                                          }
                                        : undefined
                                }
                            >
                                <span>{benefit.title}</span>
                                {isActive && (
                                    <span
                                        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-x-[5px] border-x-transparent border-t-[6px] border-b-0"
                                        style={{ borderTopColor: bgType === 'gradient' ? secondaryColor : tabColor }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="relative overflow-hidden bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 p-8 sm:p-10 rounded-3xl shadow-xl max-w-3xl mx-auto">
                    <div
                        className="pointer-events-none inset-0 absolute opacity-20 dark:opacity-15"
                        style={{
                            backgroundImage: `radial-gradient(${hexToRgba(activeColor, 0.35)} 1px, transparent 1px)`,
                            backgroundSize: '18px 18px'
                        }}
                    />
                    <div
                        className="pointer-events-none -top-16 -right-16 absolute w-48 h-48 rounded-full blur-3xl opacity-20 transition-colors duration-500"
                        style={{ backgroundColor: activeColor }}
                    />
                    <div key={`benefit-tab-${safeTab}`} className="relative z-10 text-center space-y-4">
                        <div
                            className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{
                                background: bgType === 'gradient'
                                    ? `linear-gradient(135deg, ${activeColor}, ${secondaryColor})`
                                    : activeColor,
                                boxShadow: `0 12px 28px -8px ${hexToRgba(activeColor, 0.45)}`
                            }}
                        >
                            <ActiveIcon className="h-7 w-7" />
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-gray-100">{activeBenefit?.title}</h3>
                        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">{activeBenefit?.description}</p>
                        {benefits.length > 1 && (
                            <div className="pt-4 flex items-center justify-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab((safeTab - 1 + benefits.length) % benefits.length)}
                                    aria-label="Previous benefit"
                                    className="w-9 h-9 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                >
                                    <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab((safeTab + 1) % benefits.length)}
                                    aria-label="Next benefit"
                                    className="w-9 h-9 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                >
                                    <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    const renderSplit = () => {
        const activeBenefit = benefits[safeTab];
        const ActiveIcon = getIcon(activeBenefit?.icon);
        const activeColor = bgType === 'solid' ? colors.primary : benefitPalette[safeTab % benefitPalette.length];

        return (
            <div
                ref={splitGridRef}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <style>{`
                    @keyframes benefit-spotlight-in {
                        0% { opacity: 0; transform: translateY(10px) scale(0.985); }
                        100% { opacity: 1; transform: translateY(0) scale(1); }
                    }
                    @keyframes benefit-progress-fill {
                        0% { width: 0%; }
                        100% { width: 100%; }
                    }
                    @keyframes benefit-icon-pop {
                        0% { opacity: 0; transform: scale(0.6) rotate(-16deg); }
                        65% { opacity: 1; transform: scale(1.08) rotate(5deg); }
                        100% { opacity: 1; transform: scale(1) rotate(0deg); }
                    }
                    @keyframes benefit-icon-float {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-4px); }
                    }
                    @keyframes benefit-ring-spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                    @keyframes benefit-ring-spin-reverse {
                        0% { transform: rotate(360deg); }
                        100% { transform: rotate(0deg); }
                    }
                    @keyframes benefit-ring-pulse {
                        0%, 100% { opacity: 0.35; transform: scale(0.95); }
                        50% { opacity: 0.75; transform: scale(1.14); }
                    }
                `}</style>

                <div ref={splitCardRef} className="lg:col-span-5 lg:order-2 lg:sticky lg:top-24 will-change-transform">
                    <div
                        className="relative overflow-hidden rounded-3xl border bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl p-6 sm:p-8 shadow-xl transition-all duration-500"
                        style={{
                            borderColor: hexToRgba(activeColor, 0.35),
                            boxShadow: `0 24px 48px -18px ${hexToRgba(activeColor, 0.28)}`
                        }}
                    >
                        <div
                            className="pointer-events-none absolute -top-20 -right-20 rtl:-right-auto rtl:-left-20 h-56 w-56 rounded-full blur-3xl opacity-25 transition-colors duration-500"
                            style={{ backgroundColor: activeColor }}
                        />
                        <div
                            className="pointer-events-none absolute inset-0 opacity-20 dark:opacity-10"
                            style={{
                                backgroundImage: `radial-gradient(${hexToRgba(activeColor, 0.4)} 1px, transparent 1px)`,
                                backgroundSize: '18px 18px'
                            }}
                        />

                        <div className="relative z-10 flex items-center justify-between gap-3 mb-6">
                            <span
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
                                style={{
                                    backgroundColor: hexToRgba(activeColor, 0.1),
                                    borderColor: hexToRgba(activeColor, 0.25),
                                    color: activeColor
                                }}
                            >
                                <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: activeColor }} />
                                <span>{String(safeTab + 1).padStart(2, '0')} / {String(benefits.length).padStart(2, '0')}</span>
                            </span>

                            {benefits.length > 1 && (
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab((prev) => (prev - 1 + benefits.length) % benefits.length)}
                                        className="h-8 w-8 rounded-full border border-gray-200/80 dark:border-zinc-700/80 bg-white/90 dark:bg-zinc-800/90 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:scale-105 transition-all cursor-pointer"
                                        aria-label="Previous benefit"
                                    >
                                        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab((prev) => (prev + 1) % benefits.length)}
                                        className="h-8 w-8 rounded-full border border-gray-200/80 dark:border-zinc-700/80 bg-white/90 dark:bg-zinc-800/90 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:scale-105 transition-all cursor-pointer"
                                        aria-label="Next benefit"
                                    >
                                        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div
                            key={`split-spotlight-${safeTab}`}
                            className="relative z-10 space-y-4"
                            style={{ animation: 'benefit-spotlight-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
                        >
                            <div className="relative inline-flex items-center justify-center w-28 h-28">
                                <div
                                    className="pointer-events-none absolute inset-1 rounded-full blur-xl"
                                    style={{
                                        backgroundColor: activeColor,
                                        animation: 'benefit-ring-pulse 2.6s ease-in-out infinite'
                                    }}
                                />
                                <div
                                    className="pointer-events-none absolute inset-0 rounded-full border border-dashed"
                                    style={{
                                        borderColor: hexToRgba(activeColor, 0.45),
                                        animation: 'benefit-ring-spin 16s linear infinite'
                                    }}
                                >
                                    <span
                                        className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full shadow-sm"
                                        style={{ backgroundColor: activeColor, boxShadow: `0 0 10px ${activeColor}` }}
                                    />
                                </div>
                                <div
                                    className="pointer-events-none absolute inset-2.5 rounded-3xl border border-dashed"
                                    style={{
                                        borderColor: hexToRgba(secondaryColor, 0.35),
                                        animation: 'benefit-ring-spin-reverse 11s linear infinite'
                                    }}
                                >
                                    <span
                                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full"
                                        style={{ backgroundColor: secondaryColor }}
                                    />
                                </div>
                                <div
                                    className="relative w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl"
                                    style={{
                                        background: bgType === 'gradient'
                                            ? `linear-gradient(135deg, ${activeColor}, ${secondaryColor})`
                                            : activeColor,
                                        boxShadow: `0 16px 32px -10px ${hexToRgba(activeColor, 0.55)}`,
                                        animation: 'benefit-icon-pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards, benefit-icon-float 3s ease-in-out 0.55s infinite'
                                    }}
                                >
                                    <ActiveIcon className="h-10 w-10" />
                                </div>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-gray-900 dark:text-gray-100 leading-snug">
                                {activeBenefit?.title}
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                                {activeBenefit?.description}
                            </p>
                        </div>

                        {benefits.length > 1 && (
                            <div className="relative z-10 mt-7 pt-5 border-t border-gray-200/70 dark:border-zinc-800/80 space-y-3">
                                <div className="h-1 w-full rounded-full bg-gray-100 dark:bg-zinc-800 overflow-hidden">
                                    <div
                                        key={`progress-${safeTab}-${isPaused ? 'paused' : 'play'}`}
                                        className="h-full rounded-full"
                                        style={{
                                            backgroundColor: activeColor,
                                            animation: isPaused ? 'none' : 'benefit-progress-fill 4s linear forwards',
                                            width: isPaused ? '100%' : undefined
                                        }}
                                    />
                                </div>
                                <div className="flex items-center justify-center gap-1.5">
                                    {benefits.map((_: any, i: number) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setActiveTab(i)}
                                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                                i === safeTab ? 'w-6' : 'w-2 bg-gray-300 dark:bg-zinc-700 hover:bg-gray-400'
                                            }`}
                                            style={i === safeTab ? { backgroundColor: activeColor } : undefined}
                                            aria-label={`Benefit ${i + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div ref={splitRightRef} className="lg:col-span-7 lg:order-1 space-y-3.5">
                    {benefits.map((benefit: any, index: number) => {
                        const itemColor = bgType === 'solid' ? colors.primary : benefitPalette[index % benefitPalette.length];
                        const isActive = safeTab === index;

                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setActiveTab(index)}
                                className={`group relative w-full overflow-hidden rounded-2xl border p-5 sm:p-6 text-start transition-all duration-300 cursor-pointer hover:-translate-y-0.5 ${
                                    isActive
                                        ? 'bg-white dark:bg-zinc-900 shadow-xl'
                                        : 'bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 shadow-xs hover:shadow-xl'
                                }`}
                                style={
                                    isActive
                                        ? {
                                              borderColor: hexToRgba(itemColor, 0.5),
                                              boxShadow: `0 14px 28px -14px ${hexToRgba(itemColor, 0.32)}`
                                          }
                                        : undefined
                                }
                            >
                                <div className="min-w-0">
                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100 leading-snug mb-1.5">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                                        {benefit.description}
                                    </p>
                                    <div
                                        className={`mt-4 h-1 rounded-full transition-all duration-500 ease-out ${
                                            isActive ? 'w-full' : 'w-10 group-hover:w-full'
                                        }`}
                                        style={{ backgroundColor: itemColor }}
                                    />
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    };

    const renderContent = () => {
        switch (config.layout) {
            case 'cards':
                return renderCards();
            case 'list':
                return renderList();
            case 'timeline':
                return renderTimeline();
            case 'tabs':
                return renderTabs();
            case 'split':
                return renderSplit();
            default:
                return renderAccordion();
        }
    };

    return (
        <section id="benefits" ref={ref} className={config.section}>
            <div
                className={`${config.container} transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
            >
                {renderSectionBadge()}
                <h2 className={`${config.title} ${subtitle ? '' : 'mb-10 sm:mb-12'}`}>{renderFormattedTitle()}</h2>
                {subtitle && (
                    <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-10 sm:mb-12 text-center max-w-3xl mx-auto leading-relaxed">
                        {subtitle}
                    </p>
                )}
                {renderContent()}
            </div>
        </section>
    );
}
