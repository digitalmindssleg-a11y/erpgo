import { Mail, Phone, Send, MapPin, ChevronRight, Sparkles, Facebook, Twitter, Linkedin, Instagram, Youtube, Github, Globe } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { getAdminSetting, getImagePath } from '@/utils/helpers';
import { hexToRgba } from './utils';
import { useState } from 'react';
import { toast } from 'sonner';

const SOCIAL_ICON_MAP: Record<string, any> = {
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
    Youtube,
    Github,
    Globe
};

interface FooterProps {
    settings?: any;
}

const FOOTER_VARIANTS = {
    footer1: {
        footer: 'relative overflow-hidden bg-white/60 dark:bg-zinc-950/70 backdrop-blur-xl text-slate-900 dark:text-slate-100',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-12',
        companyName: 'text-xl font-bold tracking-tight text-slate-900 dark:text-white lg:max-w-[180px] max-w-[140px] inline-block',
        description: 'text-slate-600 dark:text-slate-400 leading-relaxed text-sm',
        sectionTitle: 'text-xs font-bold tracking-wider mb-5 text-slate-900 dark:text-slate-100',
        newsletterTitle: 'text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white',
        copyright: 'border-t border-slate-200/70 dark:border-zinc-800/70 mt-12 pt-7 text-slate-500 dark:text-slate-400 text-sm',
        layout: 'standard'
    },
    footer2: {
        footer: 'relative overflow-hidden bg-white/70 dark:bg-zinc-950/75 backdrop-blur-xl border-t border-slate-200/70 dark:border-zinc-800/70',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        grid: 'flex flex-col md:flex-row justify-between items-start space-y-8 md:space-y-0 md:space-x-12 rtl:md:space-x-reverse',
        companyName: 'text-xl font-bold tracking-tight text-slate-900 dark:text-white lg:max-w-[180px] max-w-[140px] inline-block',
        description: 'text-slate-600 dark:text-slate-400 text-sm max-w-md leading-relaxed',
        sectionTitle: 'text-xs font-bold tracking-wider text-slate-900 dark:text-slate-100 mb-4',
        newsletterTitle: 'text-base font-bold tracking-tight text-slate-900 dark:text-white mb-1',
        copyright: 'mt-12 pt-7 border-t border-slate-200/70 dark:border-zinc-800/70 text-slate-500 dark:text-slate-400 text-sm',
        layout: 'minimal'
    },
    footer3: {
        footer: 'relative overflow-hidden bg-white/60 dark:bg-zinc-950/70 backdrop-blur-xl text-slate-900 dark:text-slate-100 border-t border-slate-200/70 dark:border-zinc-800/70',
        container: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10',
        grid: 'space-y-12',
        companyName: 'text-3xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white lg:max-w-[180px] max-w-[140px] inline-block',
        description: 'text-slate-600 dark:text-slate-400 text-base mb-6 max-w-2xl mx-auto leading-relaxed',
        sectionTitle: 'text-xs font-bold tracking-wider mb-4 text-slate-900 dark:text-slate-100',
        newsletterTitle: 'text-xl font-bold tracking-tight mb-1.5 text-slate-900 dark:text-white',
        copyright: 'border-t border-slate-200/70 dark:border-zinc-800/70 mt-14 pt-7 text-slate-500 dark:text-slate-400 text-sm',
        layout: 'centered'
    },
    footer4: {
        footer: 'relative overflow-hidden bg-white/65 dark:bg-zinc-950/75 backdrop-blur-xl border-t border-slate-200/70 dark:border-zinc-800/70',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        grid: 'grid grid-cols-1 lg:grid-cols-2 gap-14 items-start',
        companyName: 'text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-4 lg:max-w-[180px] max-w-[140px] inline-block',
        description: 'text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-sm',
        sectionTitle: 'text-xs font-bold tracking-wider mb-5 text-slate-900 dark:text-slate-100',
        newsletterTitle: 'text-lg font-bold tracking-tight mb-1.5 text-slate-900 dark:text-white',
        copyright: 'border-t border-slate-200/70 dark:border-zinc-800/70 mt-12 pt-7 text-slate-500 dark:text-slate-400 text-sm',
        layout: 'split'
    },
    footer5: {
        footer: 'relative overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10',
        companyName: 'text-3xl font-bold tracking-tight mb-4 text-white drop-shadow-md lg:max-w-[180px] max-w-[140px] inline-block',
        description: 'text-white/90 mb-6 leading-relaxed text-sm',
        sectionTitle: 'text-xs font-bold tracking-wider mb-5 text-white',
        newsletterTitle: 'text-xl font-bold tracking-tight mb-1.5 text-white',
        copyright: 'border-t border-white/25 mt-12 pt-7 text-white/85 text-sm',
        layout: 'modern'
    }
};

export default function Footer({ settings }: FooterProps) {
    const [emailInput, setEmailInput] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const sectionData = settings?.config_sections?.sections?.footer || {};
    const variant = sectionData.variant || 'footer1';
    const config = FOOTER_VARIANTS[variant as keyof typeof FOOTER_VARIANTS] || FOOTER_VARIANTS.footer1;

    const companyName = settings?.company_name || 'ERPGo SaaS';
    const description = sectionData.description || 'The complete business management solution for modern enterprises.';
    const contactEmail = settings?.contact_email || 'support@erpgosaas.com';
    const phone = settings?.contact_phone || '+1 (555) 123-4567';
    const contactAddress = settings?.company_address || settings?.contact_address || '';
    const socialLinks: Array<{ name?: string; icon?: string; href?: string }> = sectionData.social_links || [];
    const newsletterTitle = sectionData.newsletter_title || 'Join Our Community';
    const newsletterDescription = sectionData.newsletter_description || sectionData.newsletter_subtitle || 'We build modern web tools to help you jump-start your daily business work.';
    const newsletterButtonText = sectionData.newsletter_button_text || 'Subscribe';
    const copyrightText = sectionData.copyright_text || `© ${new Date().getFullYear()} ${companyName}. All rights reserved.`;
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!emailInput.trim()) {
            toast.error('Please enter your email address');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch(route('newsletter.subscribe'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                },
                body: JSON.stringify({
                    email: emailInput.trim()
                })
            });

            const data = await response.json();

            if (data.success) {
                toast.success(data.message || 'Thank you for subscribing to our newsletter!');
                setEmailInput('');
            } else {
                toast.error(data.message || 'Failed to subscribe. Please try again.');
            }
        } catch (error) {
            toast.error('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const themeMode = getAdminSetting('themeMode') || 'light';
    const isDark = themeMode === 'dark';
    const isLightBackground = config.layout !== 'modern' && !isDark;
    const logoKey = isLightBackground ? 'logo_dark' : 'logo_light';
    const logoPath = getAdminSetting(logoKey);
    const logoUrl = logoPath ? getImagePath(logoPath) : null;

    const getBackgroundStyle = () => {
        if (config.layout === 'modern') {
            if (bgType === 'solid') {
                return { backgroundColor: colors.primary };
            }
            return {
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 50%, ${colors.accent} 100%)`,
                backgroundSize: '400% 400%',
                animation: 'gradientShift 15s ease infinite'
            };
        }
        return {};
    };

    const isLightSurface = config.layout !== 'modern';
    const isModernSurface = config.layout === 'modern';

    const renderDecorations = () => (
        <>
            <div
                className="h-px w-full"
                style={{
                    background: isModernSurface
                        ? 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)'
                        : `linear-gradient(90deg, transparent 0%, ${hexToRgba(colors.primary, 0.45)} 50%, transparent 100%)`
                }}
            />
            {!isModernSurface && bgType === 'gradient' && (
                <div
                    className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-48 rounded-full blur-3xl opacity-15"
                    style={{ background: colors.primary }}
                />
            )}
        </>
    );

    const renderContactRow = (Icon: any, text: string) => (
        <div className={`flex items-center gap-3 text-sm ${config.layout === 'centered' ? 'justify-center' : ''}`}>
            <span
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                    backgroundColor: isModernSurface ? 'rgba(255,255,255,0.16)' : hexToRgba(colors.primary, isLightSurface ? 0.1 : 0.16),
                    color: isModernSurface ? '#ffffff' : colors.primary
                }}
            >
                <Icon className="h-4 w-4" />
            </span>
            <span className={isLightSurface ? 'text-slate-600 dark:text-slate-300' : isModernSurface ? 'text-white/90' : 'text-gray-300'}>
                {text}
            </span>
        </div>
    );

    const renderCompanyInfo = () => (
        <div className={config.layout === 'standard' ? 'lg:col-span-2 space-y-5' : config.layout === 'minimal' ? 'flex-1 space-y-4' : config.layout === 'split' ? 'space-y-4 mb-8' : ''}>
            <Link
                href={route('landing.page')}
                className={config.companyName}
                style={!isLightSurface && !isModernSurface ? { color: colors.primary } : undefined}
            >
                {logoUrl ? (
                    <img
                        src={logoUrl}
                        alt={companyName}
                        className={config.layout === 'centered' ? 'h-12 w-auto mx-auto object-contain' : config.layout === 'minimal' ? 'h-8 w-auto object-contain' : 'h-9 w-auto object-contain'}
                    />
                ) : (
                    companyName
                )}
            </Link>
            <p className={config.description}>{description}</p>
            <div className="space-y-2.5 pt-1">
                {renderContactRow(Mail, contactEmail)}
                {renderContactRow(Phone, phone)}
                {contactAddress && renderContactRow(MapPin, contactAddress)}
            </div>
        </div>
    );

    const renderNavLink = (link: any, linkIndex: number) => {
        const resolvedHref = link.href?.startsWith('/page/')
            ? route('custom-page.show', link.href.replace('/page/', ''))
            : link.href;
        const linkClass = `group inline-flex items-center text-sm transition-colors ${
            isLightSurface
                ? 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                : isModernSurface
                    ? 'text-white/85 hover:text-white'
                    : 'text-gray-400 hover:text-white'
        }`;
        const chevron = (
            <ChevronRight
                className="w-0 h-3.5 rtl:rotate-180 opacity-0 -translate-x-1 group-hover:w-3.5 group-hover:mr-1.5 rtl:group-hover:mr-0 rtl:group-hover:ml-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0 overflow-hidden"
                style={{ color: isModernSurface ? '#ffffff' : colors.primary }}
            />
        );

        return (
            <li key={linkIndex}>
                {link.target === '_blank' ? (
                    <a href={resolvedHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {chevron}
                        <span>{link.text}</span>
                    </a>
                ) : (
                    <Link href={resolvedHref} className={linkClass}>
                        {chevron}
                        <span>{link.text}</span>
                    </Link>
                )}
            </li>
        );
    };

    const renderNavigationSections = () => {
        const sectionNodes = sectionData.navigation_sections?.map((section: any, index: number) => {
            if (!section.links?.length) return null;
            return (
                <div key={index} className={config.layout === 'minimal' ? 'min-w-0' : ''}>
                    <h3 className={config.sectionTitle}>{section.title}</h3>
                    <ul className="space-y-2.5">
                        {section.links.map((link: any, linkIndex: number) => renderNavLink(link, linkIndex))}
                    </ul>
                </div>
            );
        });

        if (config.layout === 'standard') {
            return <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-8">{sectionNodes}</div>;
        }
        if (config.layout === 'minimal') {
            return <div className="flex flex-wrap gap-8">{sectionNodes}</div>;
        }
        if (config.layout === 'centered') {
            return <div className="flex flex-wrap justify-center gap-12">{sectionNodes}</div>;
        }
        if (config.layout === 'split') {
            return <div className="grid grid-cols-2 md:grid-cols-3 gap-8">{sectionNodes}</div>;
        }
        return sectionNodes;
    };

    const renderNewsletterBanner = () => (
        <div
            className="mb-12 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border backdrop-blur-md shadow-sm"
            style={{
                background: bgType === 'gradient'
                    ? `linear-gradient(135deg, ${hexToRgba(colors.primary, 0.08)} 0%, ${hexToRgba(colors.secondary, 0.04)} 100%)`
                    : hexToRgba(colors.primary, 0.06),
                borderColor: hexToRgba(colors.primary, 0.18)
            }}
        >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="max-w-xl">
                    <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-3"
                        style={{
                            backgroundColor: hexToRgba(colors.primary, 0.14),
                            color: colors.primary
                        }}
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        Newsletter
                    </span>
                    <h3 className={config.newsletterTitle}>{newsletterTitle}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
                        {newsletterDescription}
                    </p>
                </div>

                <form onSubmit={handleNewsletterSubmit} className="w-full lg:w-auto lg:min-w-[380px]">
                    <div className="flex flex-col sm:flex-row gap-2.5 bg-white/95 dark:bg-zinc-900 p-1.5 rounded-2xl sm:rounded-full border border-slate-200/80 dark:border-zinc-800 shadow-sm">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            disabled={isSubmitting}
                            className="flex-1 bg-transparent px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none disabled:opacity-50"
                        />
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center justify-center gap-2 text-white px-6 py-2.5 rounded-xl sm:rounded-full text-sm font-semibold transition-all duration-300 hover:opacity-95 disabled:opacity-50 shrink-0 shadow-sm"
                            style={{
                                backgroundColor: colors.primary,
                                boxShadow: `0 6px 18px -4px ${hexToRgba(colors.primary, 0.45)}`
                            }}
                        >
                            <span>{isSubmitting ? 'Subscribing...' : newsletterButtonText}</span>
                            <Send className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

    const renderNewsletter = () => {
        const badgeStyle = isModernSurface
            ? { backgroundColor: 'rgba(255,255,255,0.18)', color: '#ffffff' }
            : { backgroundColor: hexToRgba(colors.primary, 0.14), color: colors.primary };

        const cardClass = isLightSurface
            ? 'rounded-2xl p-5 border backdrop-blur-md shadow-sm'
            : isModernSurface
                ? 'rounded-2xl p-5 border border-white/25 bg-white/10 backdrop-blur-md'
                : 'rounded-2xl p-5 border border-zinc-800/90 bg-zinc-900/60 backdrop-blur-md';

        const cardStyle = isLightSurface
            ? {
                  background: bgType === 'gradient'
                      ? `linear-gradient(135deg, ${hexToRgba(colors.primary, 0.08)} 0%, ${hexToRgba(colors.secondary, 0.04)} 100%)`
                      : hexToRgba(colors.primary, 0.06),
                  borderColor: hexToRgba(colors.primary, 0.18)
              }
            : undefined;

        const isCompactForm = config.layout === 'modern' || config.layout === 'minimal';

        const formWrapperClass = isCompactForm
            ? 'flex flex-col gap-2.5'
            : isLightSurface
                ? 'flex flex-col sm:flex-row gap-2 bg-white/95 dark:bg-zinc-900 p-1.5 rounded-2xl sm:rounded-full border border-slate-200/80 dark:border-zinc-800 shadow-sm'
                : 'flex flex-col sm:flex-row gap-2 bg-zinc-950/90 p-1.5 rounded-2xl sm:rounded-full border border-zinc-800';

        const inputClass = isCompactForm
            ? isLightSurface
                ? 'w-full px-4 py-2.5 rounded-xl text-sm bg-white/95 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none disabled:opacity-50'
                : 'w-full px-4 py-2.5 rounded-xl text-sm bg-white/15 border border-white/25 text-white placeholder-white/70 focus:bg-white/20 focus:outline-none disabled:opacity-50'
            : isLightSurface
                ? 'flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none disabled:opacity-50'
                : 'flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-white placeholder-white/50 focus:outline-none disabled:opacity-50';

        return (
            <div className={`${cardClass} ${config.layout === 'centered' ? 'max-w-lg mx-auto text-left rtl:text-right' : ''}`} style={cardStyle}>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2.5" style={badgeStyle}>
                    <Sparkles className="w-3 h-3" />
                    Newsletter
                </span>
                <h3 className={config.newsletterTitle}>{newsletterTitle}</h3>
                <p className={`text-sm mb-4 leading-relaxed ${isLightSurface ? 'text-slate-600 dark:text-slate-400' : isModernSurface ? 'text-white/85' : 'text-gray-400'}`}>
                    {newsletterDescription}
                </p>
                <form onSubmit={handleNewsletterSubmit} className={formWrapperClass}>
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        disabled={isSubmitting}
                        className={inputClass}
                    />
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`inline-flex items-center justify-center gap-1.5 font-semibold text-sm transition-all duration-300 hover:opacity-95 disabled:opacity-50 shrink-0 ${
                            isCompactForm ? 'w-full px-5 py-2.5 rounded-xl' : 'px-5 py-2 rounded-xl sm:rounded-full'
                        }`}
                        style={{
                            backgroundColor: isModernSurface ? '#ffffff' : colors.primary,
                            color: isModernSurface ? colors.primary : '#ffffff',
                            boxShadow: isModernSurface ? 'none' : `0 6px 18px -4px ${hexToRgba(colors.primary, 0.45)}`
                        }}
                    >
                        <span>{isSubmitting ? 'Subscribing...' : newsletterButtonText}</span>
                        <Send className="h-3.5 w-3.5" />
                    </button>
                </form>
            </div>
        );
    };

    const renderSocialLinks = () => {
        if (!socialLinks.length) return null;
        return (
            <div className="flex items-center gap-2.5">
                {socialLinks.map((social, index) => {
                    const IconComponent = SOCIAL_ICON_MAP[social.icon || 'Globe'] || Globe;
                    return (
                        <a
                            key={index}
                            href={social.href || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name || social.icon || 'Social Link'}
                            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 hover:-translate-y-0.5 ${
                                !isLightSurface
                                    ? 'bg-white/10 border-white/15 text-gray-200 hover:text-white hover:bg-white/20'
                                    : 'bg-white/90 dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-slate-300 hover:text-white'
                            }`}
                            onMouseEnter={(e) => {
                                if (isLightSurface) {
                                    e.currentTarget.style.backgroundColor = colors.primary;
                                    e.currentTarget.style.borderColor = colors.primary;
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (isLightSurface) {
                                    e.currentTarget.style.backgroundColor = '';
                                    e.currentTarget.style.borderColor = '';
                                }
                            }}
                        >
                            <IconComponent className="w-4 h-4" />
                        </a>
                    );
                })}
            </div>
        );
    };

    const renderCopyrightBar = () => {
        const hasSocial = socialLinks.length > 0;
        const alignClass = config.layout === 'centered'
            ? 'flex flex-col items-center gap-4 text-center'
            : hasSocial
                ? 'flex flex-col sm:flex-row justify-between items-center gap-4'
                : 'text-center';

        return (
            <div className={`${config.copyright} ${alignClass}`}>
                <p>{copyrightText}</p>
                {hasSocial && renderSocialLinks()}
            </div>
        );
    };

    if (config.layout === 'minimal') {
        return (
            <footer className={config.footer}>
                {renderDecorations()}
                <div className={`${config.container} py-14`}>
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-8 lg:space-y-0 gap-8">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-12 space-y-6 lg:space-y-0">
                            {renderCompanyInfo()}
                            {renderNavigationSections()}
                        </div>
                        <div className="lg:ml-auto lg:max-w-md w-full">
                            {renderNewsletter()}
                        </div>
                    </div>
                    {renderCopyrightBar()}
                </div>
            </footer>
        );
    }

    if (config.layout === 'centered') {
        return (
            <footer className={config.footer}>
                {renderDecorations()}
                <div className={`${config.container} py-16 sm:py-20`}>
                    <div className={config.grid}>
                        {renderCompanyInfo()}
                        {renderNavigationSections()}
                        {renderNewsletter()}
                    </div>
                    {renderCopyrightBar()}
                </div>
            </footer>
        );
    }

    if (config.layout === 'split') {
        return (
            <footer className={config.footer}>
                {renderDecorations()}
                <div className={`${config.container} py-16 sm:py-20`}>
                    <div className={config.grid}>
                        <div>
                            {renderCompanyInfo()}
                            {renderNewsletter()}
                        </div>
                        <div>
                            {renderNavigationSections()}
                        </div>
                    </div>
                    {renderCopyrightBar()}
                </div>
            </footer>
        );
    }

    return (
        <footer className={config.footer} style={getBackgroundStyle()}>
            {isModernSurface && (
                <>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <style>{`
                        @keyframes gradientShift {
                            0% { background-position: 0% 50%; }
                            50% { background-position: 100% 50%; }
                            100% { background-position: 0% 50%; }
                        }
                    `}</style>
                </>
            )}
            {renderDecorations()}
            <div className={`${config.container} py-12 sm:py-16`}>
                {config.layout === 'standard' && renderNewsletterBanner()}
                <div className={config.grid}>
                    {renderCompanyInfo()}
                    {renderNavigationSections()}
                    {config.layout !== 'standard' && renderNewsletter()}
                </div>
                {renderCopyrightBar()}
            </div>
        </footer>
    );
}
