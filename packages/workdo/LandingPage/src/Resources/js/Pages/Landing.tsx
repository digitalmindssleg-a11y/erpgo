import { Head, usePage } from '@inertiajs/react';
import { useCallback } from 'react';
import { getAdminSetting, getImagePath } from '@/utils/helpers';
import CookieConsent from "@/components/cookie-consent";
import { BrandProvider, useBrand } from '@/contexts/brand-context';
// Import components
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Features from './components/Features';
import Modules from './components/Modules';
import UserJourney from './components/UserJourney';
import Benefits from './components/Benefits';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Contact from './components/Contact';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { LandingBackground, getLandingBackgroundStyle } from './components/LandingBackground';
import { resolveSectionOrder } from './components/utils';

// Type definitions for better type safety
interface SectionData {
    [key: string]: any;
}

interface SectionVisibility {
    [key: string]: boolean;
}

interface ConfigSections {
    sections?: SectionData;
    section_visibility?: SectionVisibility;
    section_order?: string[];
    colors?: {
        primary: string;
        secondary: string;
        accent: string;
        bg_type?: 'solid' | 'gradient' | string;
        bg_shape?: 'none' | 'square' | 'circle' | 'pentagon' | 'dots' | 'strips' | string;
        gradient_direction?: 'vertical' | 'horizontal' | 'diagonal' | string;
    };
}

interface LandingProps {
    settings?: {
        company_name?: string;
        contact_email?: string;
        contact_phone?: string;
        contact_address?: string;
        config_sections?: ConfigSections;
    };
}

function LandingContent({ settings }: LandingProps) {
    const { settings: brandSettings } = useBrand();
    const { adminAllSetting } = usePage().props as any;
    const favicon = getAdminSetting('favicon');
    const faviconUrl = favicon ? getImagePath(favicon) : null;

    // Super Admin SEO Settings
    const metaTitle = getAdminSetting('metaTitle') || settings?.company_name || 'ERPGo SaaS';
    const metaKeywords = getAdminSetting('metaKeywords');
    const metaDescription = getAdminSetting('metaDescription');
    const metaImage = getAdminSetting('metaImage');
    const metaImageUrl = metaImage ? getImagePath(metaImage) : null;

    const isSectionVisible = (key: string) => {
        return settings?.config_sections?.section_visibility?.[key] !== false;
    };

    const sectionOrder = resolveSectionOrder(settings?.config_sections?.section_order);

    const renderSection = useCallback((sectionKey: string) => {
        if (!isSectionVisible(sectionKey)) return null;

        switch (sectionKey) {
            case 'header':
                return <Header key={sectionKey} settings={settings} />;
            case 'hero':
                return <Hero key={sectionKey} settings={settings} />;
            case 'stats':
                return <Stats key={sectionKey} settings={settings} />;
            case 'features':
                return <Features key={sectionKey} settings={settings} />;
            case 'modules':
                return <Modules key={sectionKey} settings={settings} />;
            case 'accounting_journey':
            case 'pos_journey':
            case 'projects_journey':
            case 'onboarding_journey':
                return <UserJourney key={sectionKey} sectionKey={sectionKey} settings={settings} />;
            case 'benefits':
                return <Benefits key={sectionKey} settings={settings} />;
            case 'about':
                return <About key={sectionKey} settings={settings} />;
            case 'gallery':
                return <Gallery key={sectionKey} settings={settings} />;
            case 'team':
                return <Team key={sectionKey} settings={settings} />;
            case 'testimonials':
                return <Testimonials key={sectionKey} settings={settings} />;
            case 'faq':
                return <Faq key={sectionKey} settings={settings} />;
            case 'contact':
                return <Contact key={sectionKey} settings={settings} />;
            case 'cta':
                return <CTA key={sectionKey} settings={settings} />;
            case 'footer':
                return <Footer key={sectionKey} settings={settings} />;
            default:
                return null;
        }
    }, [settings]);

    const dir = brandSettings?.layoutDirection === 'rtl' ? 'rtl' : 'ltr';
    const isDark = brandSettings?.themeMode === 'dark';

    const colors = settings?.config_sections?.colors || {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#065f46',
    };
    const primaryColor = colors.primary || '#10b77f';
    const secondaryColor = colors.secondary || '#059669';
    const accentColor = colors.accent || '#065f46';

    return (
        <div
            className={`${dir} min-h-screen w-full max-w-full overflow-x-clip relative text-gray-900 dark:text-gray-100 transition-colors duration-300`}
            data-theme={brandSettings?.themeMode}
            dir={dir}
            style={{
                direction: dir,
                scrollBehavior: 'smooth',
                ...getLandingBackgroundStyle(colors, isDark),
                '--theme-color': primaryColor,
                '--primary': primaryColor,
                '--secondary': secondaryColor,
                '--accent': accentColor,
            } as React.CSSProperties}
        >
            <Head title={metaTitle}>
                {metaKeywords && <meta name="keywords" content={metaKeywords} />}
                {metaDescription && <meta name="description" content={metaDescription} />}
                {faviconUrl && <link rel="icon" type="image/x-icon" href={faviconUrl} />}

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:title" content={metaTitle} />
                {metaKeywords && <meta property="og:keywords" content={metaKeywords} />}
                {metaDescription && <meta property="og:description" content={metaDescription} />}
                {metaImageUrl && <meta property="og:image" content={metaImageUrl} />}
            </Head>

            <style>{`
                html {
                    scroll-behavior: smooth;
                }
                section[id], [id] {
                    scroll-margin-top: 5.5rem;
                }
                @keyframes global-bg-glow-pulse {
                    0%, 100% { opacity: 0.22; transform: scale(1); }
                    50% { opacity: 0.45; transform: scale(1.06); }
                }
                @keyframes global-bg-grid-drift {
                    0% { background-position: 0px 0px; }
                    100% { background-position: 40px 40px; }
                }
                @keyframes global-bg-circle-drift {
                    0% { background-position: 0px 0px; }
                    100% { background-position: 120px 120px; }
                }
                @keyframes global-bg-pentagon-drift {
                    0% { background-position: 0px 0px; }
                    100% { background-position: 120px 120px; }
                }
                @keyframes global-bg-dots-drift {
                    0% { background-position: 0px 0px; }
                    100% { background-position: 24px 24px; }
                }
                @keyframes global-bg-shape-rotate-slow {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                @keyframes global-bg-float-slow {
                    0%, 100% { transform: translateY(0px) rotate(-8deg); }
                    50% { transform: translateY(-16px) rotate(-4deg); }
                }
                @keyframes global-bg-float-reverse {
                    0%, 100% { transform: translateY(0px) rotate(45deg); }
                    50% { transform: translateY(14px) rotate(40deg); }
                }
            `}</style>

            <LandingBackground colors={colors} isDark={isDark} />

            {/* Render sections in order */}
            <div className="relative z-10 w-full">
                {sectionOrder.map(sectionKey => renderSection(sectionKey))}
            </div>

            <CookieConsent settings={adminAllSetting || {}} />
        </div>
    );
}

export default function Landing(props: LandingProps) {
    return (
        <BrandProvider>
            <LandingContent {...props} />
        </BrandProvider>
    );
}
