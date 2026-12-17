import { ArrowRight, Sparkles } from 'lucide-react';
import { getImagePath } from '@/utils/helpers';
import { useTranslation } from 'react-i18next';
import { hexToRgba, useScrollAnimation } from './utils';

interface CTAProps {
    settings?: any;
}

const CTA_VARIANTS = {
    cta1: {
        section: 'bg-transparent py-20 sm:py-24 relative overflow-hidden',
        container: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-5 tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-9 max-w-2xl mx-auto leading-relaxed',
        buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
        layout: 'centered'
    },
    cta2: {
        section: 'bg-transparent py-20 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-5 tracking-tight',
        subtitle: 'text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed',
        buttons: 'flex flex-col sm:flex-row gap-4',
        layout: 'split'
    },
    cta3: {
        section: 'bg-transparent py-20 relative overflow-hidden',
        container: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-5 tracking-tight',
        subtitle: 'text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed',
        buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
        layout: 'card'
    },
    cta4: {
        section: 'py-24 relative overflow-hidden',
        container: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10',
        title: 'text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight',
        subtitle: 'text-lg sm:text-xl text-white/90 mb-10 leading-relaxed',
        buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
        layout: 'gradient'
    },
    cta5: {
        section: 'py-12 sm:py-14 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100 mb-2 tracking-tight',
        subtitle: 'text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed',
        buttons: 'flex flex-wrap gap-3 shrink-0',
        layout: 'minimal'
    }
};

export default function CTA({ settings }: CTAProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.cta || {};
    const variant = sectionData.variant || 'cta1';
    const config = CTA_VARIANTS[variant as keyof typeof CTA_VARIANTS] || CTA_VARIANTS.cta1;

    const title = sectionData.title || 'Ready to Transform Your Business?';
    const subtitle = sectionData.subtitle || 'Join thousands of businesses already using ERPGo SaaS to streamline their operations.';
    const primaryButton = sectionData.primary_button || 'Start Free Trial';
    const secondaryButton = sectionData.secondary_button || 'Contact Sales';
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const secondaryColor = colors.secondary || colors.primary;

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

    const getBackgroundStyle = () => {
        if (config.layout === 'gradient') {
            if (bgType === 'solid') {
                return { backgroundColor: colors.primary };
            }
            return {
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 50%, ${colors.accent} 100%)`
            };
        }
        return {};
    };

    const renderButtons = () => {
        const primaryLink = sectionData.primary_button_link || '#';
        const secondaryLink = sectionData.secondary_button_link || '#';
        const isLightSurface = config.layout !== 'gradient';

        return (
            <div className={config.buttons}>
                <a
                    href={primaryLink}
                    className={`group inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 text-base ${isLightSurface
                        ? 'text-white shadow-lg hover:shadow-xl'
                        : 'bg-white text-gray-900 hover:bg-gray-50 shadow-xl'
                        }`}
                    style={
                        isLightSurface
                            ? {
                                ...(bgType === 'gradient'
                                    ? { backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }
                                    : { backgroundColor: colors.primary }),
                                boxShadow: `0 12px 28px -8px ${hexToRgba(colors.primary, 0.45)}`
                            }
                            : { color: colors.primary }
                    }
                >
                    <span>{primaryButton}</span>
                    <ArrowRight className="ml-2 rtl:mr-2 rtl:ml-0 rtl:rotate-180 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                    href={secondaryLink}
                    className={`inline-flex items-center justify-center border px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 text-base ${isLightSurface
                        ? 'border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-zinc-800 shadow-sm'
                        : 'border-white/40 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md'
                        }`}
                >
                    {secondaryButton}
                </a>
            </div>
        );
    };

    if (config.layout === 'split') {
        return (
            <section ref={ref} className={config.section}>
                <div
                    className={`${config.container} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white/85 dark:bg-zinc-900/85 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-gray-200/80 dark:border-zinc-800/80 shadow-xl">
                        <div>
                            <h2 className={config.title}>{title}</h2>
                            <p className={config.subtitle}>{subtitle}</p>
                            {renderButtons()}
                        </div>
                        <div className="relative overflow-hidden max-h-80 rounded-2xl shadow-lg border border-gray-200/70 dark:border-zinc-800/70">
                            {sectionData.image ? (
                                <img
                                    src={sectionData.image.startsWith('http') ? sectionData.image : getImagePath(sectionData.image)}
                                    alt="CTA Image"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-zinc-800 dark:to-zinc-900 h-72 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="w-16 h-16 bg-gray-300 dark:bg-zinc-700 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                                            <svg className="w-8 h-8 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-500 dark:text-gray-400 font-medium">{t('Upload CTA Image')}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (config.layout === 'card') {
        return (
            <section ref={ref} className={config.section}>
                <div
                    className={`${config.container} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                >
                    <div
                        className="relative overflow-hidden rounded-[2rem] border p-8 sm:p-12 lg:p-16 backdrop-blur-xl bg-white/85 dark:bg-zinc-900/85 shadow-[0_24px_70px_-18px_rgba(15,23,42,0.14)] text-center"
                        style={{ borderColor: hexToRgba(colors.primary, 0.25) }}
                    >
                        {bgType === 'gradient' && (
                            <>
                                <div
                                    className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-20"
                                    style={{ backgroundColor: colors.primary }}
                                />
                                <div
                                    className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-20"
                                    style={{ backgroundColor: colors.secondary }}
                                />
                            </>
                        )}
                        <div
                            className="pointer-events-none absolute inset-x-0 top-0 h-1"
                            style={{
                                background: bgType === 'gradient'
                                    ? `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`
                                    : colors.primary
                            }}
                        />

                        <div className="relative z-10 space-y-6">
                            <div
                                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mx-auto"
                                style={{
                                    backgroundColor: hexToRgba(colors.primary, 0.12),
                                    border: `1px solid ${hexToRgba(colors.primary, 0.25)}`
                                }}
                            >
                                <svg className="w-7 h-7" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 leading-tight tracking-tight">{title}</h2>
                                <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">{subtitle}</p>
                            </div>
                            <div className="pt-2">
                                {renderButtons()}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (config.layout === 'minimal') {
        return (
            <section ref={ref} className={config.section}>
                <div
                    className={`${config.container} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
                        <div className="flex items-start gap-4 text-start max-w-2xl">
                            <span
                                className="w-1.5 self-stretch rounded-full shrink-0"
                                style={{
                                    background: bgType === 'gradient'
                                        ? `linear-gradient(180deg, ${colors.primary}, ${secondaryColor})`
                                        : colors.primary
                                }}
                            />
                            <div>
                                <h2 className={config.title}>{title}</h2>
                                <p className={config.subtitle}>{subtitle}</p>
                            </div>
                        </div>
                        {renderButtons()}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section ref={ref} className={config.section} style={getBackgroundStyle()}>
            {config.layout === 'gradient' ? (
                <>
                    <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-20 bg-white" />
                    <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-20 bg-black" />
                </>
            ) : bgType === 'gradient' ? (
                <div
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-56 rounded-full blur-3xl opacity-15"
                    style={{ backgroundColor: colors.primary }}
                />
            ) : null}
            <div
                className={`${config.container} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
            >
                <h2 className={config.title}>{config.layout === 'centered' ? renderFormattedTitle() : title}</h2>
                <p className={config.subtitle}>{subtitle}</p>
                {renderButtons()}
            </div>
        </section>
    );
}
