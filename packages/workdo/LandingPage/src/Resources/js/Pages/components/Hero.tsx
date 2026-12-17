import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getImagePath } from '@/utils/helpers';
import { useTranslation } from 'react-i18next';
import { hexToRgba, useScrollAnimation } from './utils';
import { Link } from '@inertiajs/react';

interface HeroProps {
    settings?: any;
}

const HERO_VARIANTS = {
    hero1: {
        section: 'bg-transparent py-16 sm:py-24 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 leading-[1.12] tracking-tight',
        subtitle: 'text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed',
        buttons: 'flex flex-col sm:flex-row gap-3.5',
        primaryBtn: 'px-7 py-3.5 rounded-xl text-base font-semibold inline-flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5',
        secondaryBtn: 'border border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md text-gray-700 dark:text-gray-200 px-7 py-3.5 rounded-xl text-base font-semibold hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all duration-300 hover:-translate-y-0.5 shadow-sm',
        layout: 'right-split',
        showImage: true
    },
    hero2: {
        section: 'bg-transparent py-16 sm:py-24 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 leading-[1.12] tracking-tight',
        subtitle: 'text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed',
        buttons: 'flex flex-col sm:flex-row gap-3.5',
        primaryBtn: 'px-7 py-3.5 rounded-xl text-base font-semibold inline-flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5',
        secondaryBtn: 'border border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md text-gray-700 dark:text-gray-200 px-7 py-3.5 rounded-xl text-base font-semibold hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all duration-300 hover:-translate-y-0.5 shadow-sm',
        layout: 'split',
        showImage: true
    },
    hero5: {
        section: 'bg-transparent py-16 sm:py-24 relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 leading-[1.12] tracking-tight',
        subtitle: 'text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed',
        buttons: 'flex flex-col sm:flex-row gap-3.5 justify-center items-center',
        primaryBtn: 'px-8 py-3.5 rounded-full text-base font-semibold inline-flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5',
        secondaryBtn: 'border border-gray-200 dark:border-zinc-700 bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md text-gray-700 dark:text-gray-200 px-8 py-3.5 rounded-full text-base font-semibold hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all duration-300 hover:-translate-y-0.5 shadow-sm',
        layout: 'centered',
        showImage: true
    },
    hero3: {
        section: 'relative bg-gray-900 dark:bg-zinc-950 py-28 md:py-36 overflow-hidden',
        container: 'relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10',
        title: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-7 leading-[1.1] tracking-tight drop-shadow-2xl text-white',
        subtitle: 'text-lg sm:text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90 leading-relaxed text-gray-200',
        buttons: 'flex flex-col sm:flex-row gap-4 justify-center items-center',
        primaryBtn: 'px-8 py-4 rounded-2xl text-base sm:text-lg font-semibold inline-flex items-center justify-center transition-all duration-300 shadow-2xl hover:-translate-y-1',
        secondaryBtn: 'border border-white/30 bg-white/10 text-white px-8 py-4 rounded-2xl text-base sm:text-lg font-semibold hover:bg-white/20 hover:border-white/50 transition-all duration-300 backdrop-blur-md hover:-translate-y-1',
        layout: 'background',
        showImage: false
    },
    hero4: {
        section: 'bg-transparent py-16 md:py-24 border-b border-gray-100/80 dark:border-zinc-800/80 relative overflow-hidden',
        container: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10',
        title: 'text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 leading-[1.15] tracking-tight',
        subtitle: 'text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-9 max-w-2xl mx-auto leading-relaxed',
        buttons: 'flex flex-col sm:flex-row gap-3.5 justify-center items-center',
        primaryBtn: 'px-7 py-3 rounded-xl text-sm sm:text-base font-semibold inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-md hover:shadow-lg',
        secondaryBtn: 'text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md px-7 py-3 rounded-xl text-sm sm:text-base font-semibold hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all duration-200 border border-gray-200 dark:border-zinc-700 hover:-translate-y-0.5 shadow-sm',
        layout: 'minimal',
        showImage: false
    }
};

export default function Hero({ settings }: HeroProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.05);
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const sectionData = settings?.config_sections?.sections?.hero || {};
    const variant = sectionData.variant || 'hero1';
    const config = HERO_VARIANTS[variant as keyof typeof HERO_VARIANTS] || HERO_VARIANTS.hero1;

    const title = sectionData.title || 'Transform Your Business with ERPGo SaaS';
    const subtitle = sectionData.subtitle || 'The complete all-in-one business management solution that combines ERP, Accounting, CRM, POS, HRM, and Project Management into a single powerful platform.';
    const announcementText = sectionData.announcement_text;
    const primaryButtonText = sectionData.primary_button_text || 'Start Free Trial';
    const primaryButtonLink = sectionData.primary_button_link || route('register');
    const secondaryButtonText = sectionData.secondary_button_text || 'Request Demo';
    const secondaryButtonLink = sectionData.secondary_button_link || route('login');
    const highlightText = sectionData.highlight_text;
    const heroImage = sectionData.image;
    const buttonStyle = sectionData.button_style || 'gradient';
    const previewTabs = Array.isArray(sectionData.preview_tabs) ? sectionData.preview_tabs : [];
    const showPreviewTabs = sectionData.show_preview_tabs === true && previewTabs.length > 0;
    const activeTab = previewTabs[activeTabIndex] || previewTabs[0];
    const displayImage = (showPreviewTabs && activeTab?.image) ? activeTab.image : heroImage;
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const bgType = colors.bg_type || 'gradient';

    const getPrimaryButtonStyle = (): React.CSSProperties => {
        switch (buttonStyle) {
            case 'outline':
                return {
                    backgroundColor: 'transparent',
                    color: colors.primary,
                    borderColor: colors.primary,
                    borderWidth: '1.5px',
                    borderStyle: 'solid',
                };
            case 'glass':
                return {
                    backgroundColor: hexToRgba(colors.primary, 0.14),
                    color: colors.primary,
                    borderColor: hexToRgba(colors.primary, 0.3),
                    borderWidth: '1px',
                    borderStyle: 'solid',
                };
            case 'solid':
                return {
                    backgroundColor: colors.primary,
                    color: '#ffffff',
                    boxShadow: `0 10px 24px -8px ${hexToRgba(colors.primary, 0.45)}`,
                };
            case 'gradient':
            default:
                return {
                    backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary || colors.primary})`,
                    color: '#ffffff',
                    boxShadow: `0 12px 28px -8px ${hexToRgba(colors.primary, 0.45)}`,
                };
        }
    };

    const renderHighlightSpan = (text: string) => {
        if (bgType === 'solid') {
            return (
                <span style={{ color: colors.primary }} className="inline-block">
                    {text}
                </span>
            );
        }
        return (
            <span
                className="bg-clip-text text-transparent inline-block"
                style={{
                    backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary || colors.primary})`
                }}
            >
                {text}
            </span>
        );
    };

    const renderTitle = () => {
        if (highlightText && title?.includes(highlightText)) {
            const titleParts = title.split(highlightText);
            return (
                <>
                    {titleParts[0]}
                    {renderHighlightSpan(highlightText)}
                    {titleParts.slice(1).join(highlightText)}
                </>
            );
        }

        const words = title.trim().split(/\s+/);
        if (words.length <= 2) {
            return renderHighlightSpan(title);
        }

        const splitIndex = Math.max(1, words.length - 2);
        const firstPart = words.slice(0, splitIndex).join(' ');
        const highlightPart = words.slice(splitIndex).join(' ');

        return (
            <>
                <span>{firstPart} </span>
                {renderHighlightSpan(highlightPart)}
            </>
        );
    };

    const renderAnnouncement = (isCenteredBlock: boolean) => {
        if (!announcementText) return null;
        return (
            <div className={`flex ${isCenteredBlock ? 'justify-center' : 'justify-start'} mb-6`}>
                <div
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold border backdrop-blur-sm"
                    style={{
                        backgroundColor: hexToRgba(colors.primary, 0.1),
                        borderColor: hexToRgba(colors.primary, 0.25),
                        color: config.layout === 'background' ? '#ffffff' : colors.primary,
                    }}
                >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" style={config.layout === 'background' ? { color: colors.primary } : undefined} />
                    <span>{announcementText}</span>
                </div>
            </div>
        );
    };

    const isExternalUrl = (url: string) => {
        try {
            return new URL(url, window.location.origin).origin !== window.location.origin;
        } catch {
            return false;
        }
    };

    const renderButtons = () => (
        <div className={config.buttons}>
            {isExternalUrl(primaryButtonLink) ? (
                <a
                    className={`${config.primaryBtn} group`}
                    style={getPrimaryButtonStyle()}
                    href={primaryButtonLink}
                >
                    {primaryButtonText}
                </a>
            ) : (
                <Link
                    className={`${config.primaryBtn} group`}
                    style={getPrimaryButtonStyle()}
                    href={primaryButtonLink}
                >
                    {primaryButtonText}
                </Link>
            )}
            {isExternalUrl(secondaryButtonLink) ? (
                <a
                    className={`${config.secondaryBtn} group`}
                    href={secondaryButtonLink}
                >
                    {secondaryButtonText}
                </a>
            ) : (
                <Link
                    className={`${config.secondaryBtn} group`}
                    href={secondaryButtonLink}
                >
                    {secondaryButtonText}
                </Link>
            )}
        </div>
    );

    const renderBackgroundImage = () => {
        if (config.layout !== 'background') return null;
        return (
            <>
                {heroImage ? (
                    <div className="absolute inset-0">
                        <img src={getImagePath(heroImage)} alt="Hero Background" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/75" />
                    </div>
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-gray-900 to-black" />
                )}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-10 left-10 rtl:left-auto rtl:right-10 w-56 h-56 rounded-full blur-3xl opacity-25 animate-pulse" style={{ backgroundColor: colors.primary }} />
                    <div className="absolute bottom-16 right-16 rtl:right-auto rtl:left-16 w-72 h-72 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" style={{ backgroundColor: colors.secondary }} />
                </div>
            </>
        );
    };

    const renderPreviewTabs = () => {
        if (!showPreviewTabs) return null;
        const tabPalette = [colors.primary, colors.secondary || colors.primary, colors.accent || colors.primary];
        const secondaryColor = colors.secondary || colors.primary;

        return (
            <div className="relative z-10 w-full flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 select-none">
                {previewTabs.map((tab: any, idx: number) => {
                    const isActive = (activeTabIndex >= previewTabs.length ? 0 : activeTabIndex) === idx;
                    const tabColor = bgType === 'solid' ? colors.primary : tabPalette[idx % tabPalette.length];
                    return (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveTabIndex(idx)}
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
                                    : {}
                            }
                        >
                            <span>{tab.title || `${t('Tab')} ${idx + 1}`}</span>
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
        );
    };

    const renderImage = () => {
        if (!config.showImage || config.layout === 'background') return null;

        if (config.layout === 'centered') {
            return (
                <div className="w-full max-w-5xl mx-auto mt-12 sm:mt-16">
                    {renderPreviewTabs()}
                    <div className="relative group">
                        <div
                            className="pointer-events-none absolute -inset-4 sm:-inset-8 rounded-3xl opacity-30 blur-3xl -z-10"
                            style={{ background: `radial-gradient(circle, ${hexToRgba(colors.primary, 0.4)} 0%, ${hexToRgba(colors.secondary, 0.2)} 45%, transparent 70%)` }}
                        />
                        <div className="relative rounded-2xl sm:rounded-3xl border border-gray-200/90 dark:border-zinc-800/90 bg-white/95 dark:bg-zinc-900/90 overflow-hidden shadow-2xl backdrop-blur-sm">
                            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-zinc-800/80 bg-gray-50/90 dark:bg-zinc-900/90">
                                <div className="flex items-center gap-1.5">
                                    <span className="h-3 w-3 rounded-full bg-red-400" />
                                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                                </div>
                                <div className="hidden sm:flex items-center gap-2 px-3.5 py-1 rounded-full text-xs border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-500 dark:text-gray-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="font-mono text-[11px]">{settings?.company_name || 'ERPGo SaaS'}</span>
                                </div>
                                <div className="w-10 hidden sm:block" />
                            </div>
                            <div className="relative overflow-hidden bg-gray-100 dark:bg-zinc-800">
                                {displayImage ? (
                                    <img src={getImagePath(displayImage)} alt="Hero Showcase" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]" />
                                ) : (
                                    <div className="py-24 text-center text-gray-500 dark:text-gray-400">{t('Hero Image')}</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="w-full">
                {renderPreviewTabs()}
                <div className="relative group">
                    <div
                        className="pointer-events-none absolute -inset-3 rounded-3xl blur-2xl opacity-20 group-hover:opacity-35 transition-opacity duration-500"
                        style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary || colors.accent})` }}
                    />
                    <div className="relative bg-white/85 dark:bg-zinc-900/85 backdrop-blur-xl rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 flex items-center justify-center overflow-hidden shadow-[0_24px_70px_-18px_rgba(15,23,42,0.18)]">
                        {displayImage ? (
                            <img src={getImagePath(displayImage)} alt="Hero" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                        ) : (
                            <span className="text-gray-500 dark:text-gray-400 p-12">{t('Hero Image')}</span>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    const isSplit = config.layout === 'split' || config.layout === 'right-split';

    const renderContent = () => (
        <div className={isSplit ? '' : 'w-full text-center'}>
            {renderAnnouncement(!isSplit)}
            <h1 className={config.title}>
                {renderTitle()}
            </h1>
            <p className={config.subtitle}>
                {subtitle}
            </p>
            {renderButtons()}
        </div>
    );

    return (
        <section ref={ref} className={config.section}>
            {renderBackgroundImage()}
            <div
                className={`${config.container} transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
            >
                {isSplit ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {config.layout === 'right-split' ? (
                            <>
                                {renderImage()}
                                {renderContent()}
                            </>
                        ) : (
                            <>
                                {renderContent()}
                                {renderImage()}
                            </>
                        )}
                    </div>
                ) : (
                    <>
                        {renderContent()}
                        {renderImage()}
                    </>
                )}
            </div>
        </section>
    );
}
