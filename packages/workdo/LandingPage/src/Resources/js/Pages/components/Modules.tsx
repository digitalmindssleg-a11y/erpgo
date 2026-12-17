import { useState, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Eye, Monitor, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getImagePath } from '@/utils/helpers';
import { hexToRgba, useScrollAnimation } from './utils';

interface ModulesProps {
    settings?: any;
}

const MODULES_VARIANTS = {
    modules1: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-10 sm:mb-12 text-center max-w-3xl mx-auto leading-relaxed',
        layout: 'tabs'
    },
    modules2: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-12 sm:mb-14 text-center max-w-3xl mx-auto leading-relaxed',
        layout: 'cards'
    },
    modules3: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-12 sm:mb-14 text-center max-w-3xl mx-auto leading-relaxed',
        layout: 'accordion'
    },
    modules4: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-12 sm:mb-14 text-center max-w-3xl mx-auto leading-relaxed',
        layout: 'slider'
    },
    modules5: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-12 sm:mb-14 text-center max-w-3xl mx-auto leading-relaxed',
        layout: 'grid'
    },
    modules6: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 text-center tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-12 sm:mb-14 text-center max-w-3xl mx-auto leading-relaxed',
        layout: 'showcase'
    }
};

export default function Modules({ settings }: ModulesProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.modules || {};
    const variant = sectionData.variant || 'modules1';
    const config = MODULES_VARIANTS[variant as keyof typeof MODULES_VARIANTS] || MODULES_VARIANTS.modules1;

    const title = sectionData.title || 'Complete Business Solutions';
    const subtitle = sectionData.subtitle || 'Discover our comprehensive modules designed to streamline every aspect of your business operations';
    const badgeLabel = sectionData.label || t('Modules');
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const secondaryColor = colors.secondary || colors.primary;
    const accentColor = colors.accent || colors.primary;
    const modulePalette = [colors.primary, secondaryColor, accentColor];

    const [activeTab, setActiveTab] = useState(0);
    const [openAccordion, setOpenAccordion] = useState(0);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const defaultModules = [
        { key: 'sales', label: 'Sales & Accounting', title: 'Account Helps You Simplify Your Accounting and Billing', description: 'Comprehensive financial management system', image: '' },
        { key: 'crm', label: 'CRM System', title: 'Customer Relationship Management', description: 'Manage your customer relationships effectively', image: '' },
        { key: 'hrm', label: 'Human Resources', title: 'HR Management System', description: 'Complete employee management solution', image: '' }
    ];

    const modules = sectionData.modules?.length > 0 ? sectionData.modules : defaultModules;

    useEffect(() => {
        if ((config.layout !== 'slider' && config.layout !== 'showcase') || !isVisible || modules.length <= 1 || isPaused) return;
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % modules.length);
        }, 4200);
        return () => clearInterval(interval);
    }, [config.layout, isVisible, modules.length, isPaused]);

    const safeTab = modules.length > 0 ? activeTab % modules.length : 0;
    const safeSlide = modules.length > 0 ? currentSlide % modules.length : 0;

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

    const resolveImage = (image?: string) => {
        if (!image) return null;
        return image.startsWith('http') ? image : getImagePath(image);
    };

    const renderPreviewImage = (imgUrl: string, alt: string) => (
        <a
            href={imgUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={t('Open image in new tab')}
            className="group/img relative z-10 block w-full h-full overflow-hidden"
        >
            <img
                src={imgUrl}
                alt={alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[2px] opacity-0 group-hover/img:opacity-100 transition-opacity duration-300">
                <span className="w-11 h-11 rounded-full bg-white/95 dark:bg-zinc-900/95 text-gray-900 dark:text-white shadow-lg flex items-center justify-center transition-transform duration-300 scale-90 group-hover/img:scale-100">
                    <Eye className="h-5 w-5" />
                </span>
            </span>
        </a>
    );

    const renderTabs = () => {
        const activeModule = modules[safeTab];
        const activeColor = bgType === 'solid' ? colors.primary : modulePalette[safeTab % modulePalette.length];
        const imgUrl = resolveImage(activeModule?.image);

        return (
            <div className="space-y-7">
                <div className="relative z-10 w-full flex flex-wrap items-center justify-center gap-2 sm:gap-3 select-none">
                    {modules.map((module: any, index: number) => {
                        const tabColor = bgType === 'solid' ? colors.primary : modulePalette[index % modulePalette.length];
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
                                <span>{module.label}</span>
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

                <div className="relative overflow-hidden rounded-3xl border border-gray-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-xl">
                    <div
                        className="pointer-events-none -top-20 -left-20 absolute w-64 h-64 rounded-full blur-3xl opacity-15 transition-colors duration-500"
                        style={{ backgroundColor: activeColor }}
                    />
                    <div
                        key={`tab-stage-${safeTab}`}
                        className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 lg:p-12"
                    >
                        <div className="lg:col-span-6 space-y-4 text-start">
                            <span
                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border"
                                style={{
                                    backgroundColor: hexToRgba(activeColor, 0.1),
                                    borderColor: hexToRgba(activeColor, 0.25),
                                    color: activeColor
                                }}
                            >
                                {activeModule?.label}
                            </span>
                            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-gray-100 leading-snug">
                                {activeModule?.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed">
                                {activeModule?.description}
                            </p>
                            {modules.length > 1 && (
                                <div className="pt-4 flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab((safeTab - 1 + modules.length) % modules.length)}
                                        aria-label="Previous module"
                                        className="w-9 h-9 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                    >
                                        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab((safeTab + 1) % modules.length)}
                                        aria-label="Next module"
                                        className="w-9 h-9 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                    >
                                        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="lg:col-span-6">
                            <div
                                className="relative rounded-2xl overflow-hidden border border-gray-200/70 dark:border-zinc-800 shadow-sm h-64 sm:h-80 flex items-center justify-center group"
                                style={{
                                    background: `linear-gradient(135deg, ${hexToRgba(activeColor, 0.08)} 0%, ${hexToRgba(secondaryColor, 0.03)} 100%)`
                                }}
                            >
                                <div
                                    className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-15"
                                    style={{
                                        backgroundImage: `radial-gradient(${hexToRgba(activeColor, 0.4)} 1px, transparent 1px)`,
                                        backgroundSize: '18px 18px'
                                    }}
                                />
                                {imgUrl ? (
                                    renderPreviewImage(imgUrl, activeModule?.title)
                                ) : (
                                    <div
                                        className="relative z-10 w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl transition-transform duration-300 group-hover:scale-110"
                                        style={{
                                            background: bgType === 'gradient'
                                                ? `linear-gradient(135deg, ${activeColor}, ${secondaryColor})`
                                                : activeColor,
                                            boxShadow: `0 16px 32px -10px ${hexToRgba(activeColor, 0.45)}`
                                        }}
                                    >
                                        <Monitor className="h-10 w-10" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderCards = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {modules.map((module: any, index: number) => {
                const itemColor = bgType === 'solid' ? colors.primary : modulePalette[index % modulePalette.length];
                const imgUrl = resolveImage(module.image);

                return (
                    <div
                        key={index}
                        className="group relative overflow-hidden bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 p-6 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                    >
                        <div
                            className="pointer-events-none -top-12 -right-12 absolute w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                            style={{ backgroundColor: itemColor }}
                        />
                        <div className="relative z-10">
                            <div
                                className="relative h-44 rounded-xl mb-5 flex items-center justify-center overflow-hidden border border-gray-200/60 dark:border-zinc-800"
                                style={{
                                    background: `linear-gradient(135deg, ${hexToRgba(itemColor, 0.08)} 0%, ${hexToRgba(secondaryColor, 0.03)} 100%)`
                                }}
                            >
                                {imgUrl ? (
                                    renderPreviewImage(imgUrl, module.title)
                                ) : (
                                    <div
                                        className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                                        style={{ backgroundColor: hexToRgba(itemColor, 0.14), color: itemColor }}
                                    >
                                        <Monitor className="h-7 w-7" />
                                    </div>
                                )}
                            </div>
                            {module.label && (
                                <span
                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2.5"
                                    style={{ backgroundColor: hexToRgba(itemColor, 0.1), color: itemColor }}
                                >
                                    {module.label}
                                </span>
                            )}
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 text-start">{module.title}</h3>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed text-start">{module.description}</p>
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

    const renderAccordion = () => (
        <div className="space-y-4 max-w-4xl mx-auto">
            {modules.map((module: any, index: number) => {
                const itemColor = bgType === 'solid' ? colors.primary : modulePalette[index % modulePalette.length];
                const isOpen = openAccordion === index;
                const imgUrl = resolveImage(module.image);

                return (
                    <div
                        key={index}
                        className="relative bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 rounded-2xl shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden"
                        style={isOpen ? { borderColor: hexToRgba(itemColor, 0.45) } : undefined}
                    >
                        <button
                            type="button"
                            onClick={() => setOpenAccordion(isOpen ? -1 : index)}
                            className="w-full px-6 sm:px-8 py-5 text-start flex items-center justify-between gap-4 hover:bg-gray-50/60 dark:hover:bg-zinc-800/40 transition-colors cursor-pointer"
                            style={{ backgroundColor: isOpen ? hexToRgba(itemColor, 0.04) : 'transparent' }}
                        >
                            <div className="flex items-center gap-4 min-w-0">
                                <div
                                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300"
                                    style={{
                                        backgroundColor: isOpen ? itemColor : hexToRgba(itemColor, 0.14),
                                        color: isOpen ? '#ffffff' : itemColor
                                    }}
                                >
                                    <Monitor className="h-5 w-5" />
                                </div>
                                <div className="min-w-0">
                                    <span className="font-bold text-gray-900 dark:text-gray-100 text-base sm:text-lg block truncate">{module.label}</span>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">{module.description}</p>
                                </div>
                            </div>
                            <ChevronDown
                                className={`h-5 w-5 text-gray-400 dark:text-gray-500 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                                style={{ color: isOpen ? itemColor : undefined }}
                            />
                        </button>
                        {isOpen && (
                            <div className="px-6 sm:px-8 pb-7 border-t border-gray-100 dark:border-zinc-800/80">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-6">
                                    <div className="space-y-3 text-start">
                                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{module.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{module.description}</p>
                                    </div>
                                    <div
                                        className="h-56 sm:h-64 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-200/60 dark:border-zinc-800"
                                        style={{
                                            background: `linear-gradient(135deg, ${hexToRgba(itemColor, 0.08)} 0%, ${hexToRgba(secondaryColor, 0.03)} 100%)`
                                        }}
                                    >
                                        {imgUrl ? (
                                            renderPreviewImage(imgUrl, module.title)
                                        ) : (
                                            <div className="text-center py-8">
                                                <Monitor className="h-12 w-12 mx-auto mb-2" style={{ color: itemColor }} />
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('Module Preview')}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );

    const renderSlider = () => {
        const activeModule = modules[safeSlide];
        const activeColor = bgType === 'solid' ? colors.primary : modulePalette[safeSlide % modulePalette.length];
        const imgUrl = resolveImage(activeModule?.image);

        return (
            <div
                className="relative"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <div className="relative overflow-hidden rounded-3xl border border-gray-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-xl">
                    <div
                        className="pointer-events-none -top-24 -right-24 absolute w-72 h-72 rounded-full blur-3xl opacity-15 transition-colors duration-500"
                        style={{ backgroundColor: activeColor }}
                    />
                    <div
                        key={`slider-stage-${safeSlide}`}
                        className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-7 sm:p-12"
                    >
                        <div className="lg:col-span-6 text-start">
                            <span
                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 border"
                                style={{
                                    backgroundColor: hexToRgba(activeColor, 0.1),
                                    borderColor: hexToRgba(activeColor, 0.25),
                                    color: activeColor
                                }}
                            >
                                {activeModule?.label}
                            </span>
                            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-gray-100 mb-4 leading-snug">
                                {activeModule?.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg mb-8 leading-relaxed">
                                {activeModule?.description}
                            </p>
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    {modules.map((_: any, index: number) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() => setCurrentSlide(index)}
                                            aria-label={`Go to module ${index + 1}`}
                                            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                                safeSlide === index ? 'w-7' : 'w-2.5 bg-gray-300 dark:bg-zinc-700 hover:bg-gray-400'
                                            }`}
                                            style={safeSlide === index ? { backgroundColor: activeColor } : undefined}
                                        />
                                    ))}
                                </div>
                                {modules.length > 1 && (
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setCurrentSlide((safeSlide - 1 + modules.length) % modules.length)}
                                            aria-label="Previous module"
                                            className="w-9 h-9 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                        >
                                            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setCurrentSlide((safeSlide + 1) % modules.length)}
                                            aria-label="Next module"
                                            className="w-9 h-9 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                        >
                                            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-6">
                            <div
                                className="relative h-64 sm:h-80 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-200/70 dark:border-zinc-800 group"
                                style={{
                                    background: `linear-gradient(135deg, ${hexToRgba(activeColor, 0.08)} 0%, ${hexToRgba(secondaryColor, 0.03)} 100%)`
                                }}
                            >
                                <div
                                    className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-15"
                                    style={{
                                        backgroundImage: `radial-gradient(${hexToRgba(activeColor, 0.4)} 1px, transparent 1px)`,
                                        backgroundSize: '18px 18px'
                                    }}
                                />
                                {imgUrl ? (
                                    renderPreviewImage(imgUrl, activeModule?.title)
                                ) : (
                                    <div
                                        className="relative z-10 w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl"
                                        style={{
                                            background: bgType === 'gradient'
                                                ? `linear-gradient(135deg, ${activeColor}, ${secondaryColor})`
                                                : activeColor,
                                            boxShadow: `0 16px 32px -10px ${hexToRgba(activeColor, 0.45)}`
                                        }}
                                    >
                                        <Monitor className="h-10 w-10" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderGrid = () => (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {modules.map((module: any, index: number) => {
                const itemColor = bgType === 'solid' ? colors.primary : modulePalette[index % modulePalette.length];
                const imgUrl = resolveImage(module.image);

                return (
                    <div
                        key={index}
                        className="group relative overflow-hidden bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-200/80 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 hover:-translate-y-1.5 flex flex-col justify-between p-6 sm:p-8"
                    >
                        <div
                            className="pointer-events-none -top-12 -right-12 absolute w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                            style={{ backgroundColor: itemColor }}
                        />
                        <div className="relative z-10 flex items-start gap-5">
                            <div
                                className="w-20 h-20 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-200/60 dark:border-zinc-800 shrink-0"
                                style={{
                                    background: `linear-gradient(135deg, ${hexToRgba(itemColor, 0.1)} 0%, ${hexToRgba(secondaryColor, 0.04)} 100%)`
                                }}
                            >
                                {imgUrl ? (
                                    renderPreviewImage(imgUrl, module.title)
                                ) : (
                                    <Monitor className="h-9 w-9 transition-transform duration-300 group-hover:scale-110" style={{ color: itemColor }} />
                                )}
                            </div>
                            <div className="flex-1 min-w-0 text-start">
                                {module.label && (
                                    <span
                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2"
                                        style={{ backgroundColor: hexToRgba(itemColor, 0.12), color: itemColor }}
                                    >
                                        {module.label}
                                    </span>
                                )}
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">{module.title}</h3>
                                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{module.description}</p>
                            </div>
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

    const renderShowcase = () => {
        const activeModule = modules[safeSlide];
        const activeColor = bgType === 'solid' ? colors.primary : modulePalette[safeSlide % modulePalette.length];
        const imgUrl = resolveImage(activeModule?.image);

        return (
            <div
                className="max-w-5xl mx-auto space-y-6"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <div className="relative">
                    <div
                        className="pointer-events-none -inset-4 absolute rounded-3xl blur-3xl opacity-20 transition-colors duration-500"
                        style={{
                            background: bgType === 'gradient'
                                ? `linear-gradient(135deg, ${activeColor}, ${secondaryColor})`
                                : activeColor
                        }}
                    />
                    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-gray-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-2xl">
                        <div
                            key={`showcase-stage-${safeSlide}`}
                            className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 p-6 sm:p-8 lg:p-10"
                        >
                            <div className="lg:col-span-5 space-y-4 text-start">
                                <span
                                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border"
                                    style={{
                                        backgroundColor: hexToRgba(activeColor, 0.1),
                                        borderColor: hexToRgba(activeColor, 0.25),
                                        color: activeColor
                                    }}
                                >
                                    {activeModule?.label}
                                </span>
                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-gray-900 dark:text-gray-100 leading-snug">
                                    {activeModule?.title}
                                </h3>
                                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {activeModule?.description}
                                </p>
                            </div>

                            <div className="lg:col-span-7">
                                <div
                                    className="relative h-56 sm:h-72 rounded-2xl overflow-hidden border border-gray-200/70 dark:border-zinc-800 flex items-center justify-center shadow-sm"
                                    style={{
                                        background: `linear-gradient(135deg, ${hexToRgba(activeColor, 0.08)} 0%, ${hexToRgba(secondaryColor, 0.03)} 100%)`
                                    }}
                                >
                                    <div
                                        className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-15"
                                        style={{
                                            backgroundImage: `radial-gradient(${hexToRgba(activeColor, 0.4)} 1px, transparent 1px)`,
                                            backgroundSize: '18px 18px'
                                        }}
                                    />
                                    {imgUrl ? (
                                        renderPreviewImage(imgUrl, activeModule?.title)
                                    ) : (
                                        <div
                                            className="relative z-10 w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl"
                                            style={{
                                                background: bgType === 'gradient'
                                                    ? `linear-gradient(135deg, ${activeColor}, ${secondaryColor})`
                                                    : activeColor,
                                                boxShadow: `0 16px 32px -10px ${hexToRgba(activeColor, 0.45)}`
                                            }}
                                        >
                                            <Monitor className="h-10 w-10" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                    {modules.map((module: any, index: number) => {
                        const itemColor = bgType === 'solid' ? colors.primary : modulePalette[index % modulePalette.length];
                        const isActive = safeSlide === index;

                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setCurrentSlide(index)}
                                className={`group relative overflow-hidden rounded-2xl border p-4 text-start transition-all duration-300 cursor-pointer flex flex-col justify-between min-w-[160px] flex-1 basis-[calc(50%-0.5rem)] sm:basis-[calc(33.333%-0.75rem)] lg:basis-0 ${
                                    isActive
                                        ? 'bg-white dark:bg-zinc-900 shadow-lg -translate-y-1'
                                        : 'bg-white/75 dark:bg-zinc-900/55 border-gray-200/80 dark:border-zinc-800/80 hover:bg-white dark:hover:bg-zinc-900/85'
                                }`}
                                style={
                                    isActive
                                        ? {
                                              borderColor: hexToRgba(itemColor, 0.55),
                                              boxShadow: `0 14px 28px -12px ${hexToRgba(itemColor, 0.3)}`
                                          }
                                        : undefined
                                }
                            >
                                <div>
                                    <span
                                        className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold mb-2"
                                        style={{
                                            backgroundColor: isActive ? itemColor : hexToRgba(itemColor, 0.12),
                                            color: isActive ? '#ffffff' : itemColor
                                        }}
                                    >
                                        {module.label}
                                    </span>
                                    <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-100 line-clamp-1">
                                        {module.title}
                                    </h4>
                                </div>
                                <div className="mt-3 h-1 w-full rounded-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ease-out ${
                                            isActive ? 'w-full' : 'w-0 group-hover:w-1/2'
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
            case 'accordion':
                return renderAccordion();
            case 'slider':
                return renderSlider();
            case 'grid':
                return renderGrid();
            case 'showcase':
                return renderShowcase();
            default:
                return renderTabs();
        }
    };

    return (
        <section id="modules" ref={ref} className={config.section}>
            <div
                className={`${config.container} transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
            >
                {renderSectionBadge()}
                <h2 className={config.title}>{renderFormattedTitle()}</h2>
                <p className={config.subtitle}>{subtitle}</p>
                {renderContent()}
            </div>
        </section>
    );
}
