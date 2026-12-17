import { Head, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
    Save,
    Eye,
    Search,
    Building2,
    ArrowUpDown,
    Palette,
    PanelTop,
    Sparkles,
    PanelBottom,
    Layers,
    Boxes,
    CheckCircle2,
    BarChart3,
    Images,
    Users,
    MessageSquareQuote,
    HelpCircle,
    Mail,
    Info,
    Route,
    Megaphone,
    CreditCard,
    PanelRightClose,
    PanelRightOpen,
    Monitor,
    Smartphone,
    ExternalLink,
    Lock,
    X,
} from 'lucide-react';
import { useState, useMemo } from 'react';
import { useForm } from '@inertiajs/react';
import { toast } from 'sonner';

// Import section components
import General from './components/settings/General';
import Hero from './components/settings/Hero';
import Header from './components/settings/Header';
import Features from './components/settings/Features';
import Stats from './components/settings/Stats';
import Modules from './components/settings/Modules';
import UserJourney from './components/settings/UserJourney';
import Benefits from './components/settings/Benefits';
import About from './components/settings/About';
import Gallery from './components/settings/Gallery';
import Team from './components/settings/Team';
import Testimonials from './components/settings/Testimonials';
import Faq from './components/settings/Faq';
import Contact from './components/settings/Contact';
import CTA from './components/settings/CTA';
import Footer from './components/settings/Footer';
import Order from './components/settings/Order';
import Colors from './components/settings/Colors';
import Pricing from './components/settings/Pricing';
import { LandingPreview } from './components/LandingPreview';

interface LandingPageSetting {
    id?: number;
    company_name?: string;
    contact_email?: string;
    contact_phone?: string;
    contact_address?: string;
    config_sections?: any;
}

interface CustomPage {
    id: number;
    title: string;
    slug: string;
}

interface SettingsProps {
    settings: LandingPageSetting;
    customPages: CustomPage[];
}

type SectionKey =
    | 'general'
    | 'order'
    | 'colors'
    | 'header'
    | 'hero'
    | 'footer'
    | 'about'
    | 'features'
    | 'modules'
    | 'user_journey'
    | 'benefits'
    | 'stats'
    | 'gallery'
    | 'team'
    | 'testimonials'
    | 'faq'
    | 'contact'
    | 'cta'
    | 'pricing';

export default function Settings({ settings, customPages }: SettingsProps) {
    const { t } = useTranslation();
    const { auth } = usePage<{ auth: { user: any } }>().props;

    if (!auth.user?.permissions?.includes('manage-landing-page')) {
        return (
            <AuthenticatedLayout
                breadcrumbs={[{ label: t('Landing Page Settings') }]}
                pageTitle={t('Landing Page Settings')}
            >
                <Head title={t('Landing Page Settings')} />
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-border rounded-xl bg-muted/10">
                    <div className="p-3 rounded-full bg-muted mb-3">
                        <Lock className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground">{t('Access Restricted')}</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                        {t('You do not have permission to access this page.')}
                    </p>
                </div>
            </AuthenticatedLayout>
        );
    }

    const [activeSection, setActiveSection] = useState<SectionKey>('general');
    const [searchQuery, setSearchQuery] = useState('');
    const [showPreview, setShowPreview] = useState(true);
    const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
    const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
    const [isLoading, setIsLoading] = useState(false);

    const { data, setData, post } = useForm({
        company_name: settings.company_name || '',
        contact_email: settings.contact_email || '',
        contact_phone: settings.contact_phone || '',
        contact_address: settings.contact_address || '',
        config_sections: settings.config_sections || {
            sections: {},
            section_visibility: {
                header: true,
                hero: true,
                stats: true,
                features: true,
                modules: true,
                accounting_journey: true,
                pos_journey: true,
                projects_journey: true,
                onboarding_journey: true,
                benefits: true,
                about: true,
                gallery: true,
                team: true,
                testimonials: true,
                faq: true,
                contact: true,
                cta: true,
                footer: true,
                pricing: true,
            },
            section_order: ['header', 'hero', 'stats', 'features', 'modules', 'accounting_journey', 'pos_journey', 'projects_journey', 'onboarding_journey', 'benefits', 'about', 'gallery', 'team', 'testimonials', 'faq', 'contact', 'cta', 'footer'],
        },
    });

    const sectionGroups = useMemo(
        () => [
            {
                id: 'setup',
                label: t('Setup'),
                items: [
                    { key: 'general' as SectionKey, label: t('General'), icon: Building2 },
                    { key: 'order' as SectionKey, label: t('Order'), icon: ArrowUpDown },
                    { key: 'colors' as SectionKey, label: t('Colors'), icon: Palette },
                ],
            },
            {
                id: 'layout',
                label: t('Layout'),
                items: [
                    { key: 'header' as SectionKey, label: t('Header'), icon: PanelTop },
                    { key: 'hero' as SectionKey, label: t('Hero'), icon: Sparkles },
                    { key: 'footer' as SectionKey, label: t('Footer'), icon: PanelBottom },
                ],
            },
            {
                id: 'content',
                label: t('Content'),
                items: [
                    { key: 'features' as SectionKey, label: t('Features'), icon: Layers },
                    { key: 'modules' as SectionKey, label: t('Modules'), icon: Boxes },
                    { key: 'user_journey' as SectionKey, label: t('User Journey'), icon: Route },
                    { key: 'benefits' as SectionKey, label: t('Benefits'), icon: CheckCircle2 },
                    { key: 'about' as SectionKey, label: t('About'), icon: Info },
                ],
            },
            {
                id: 'social',
                label: t('Social'),
                items: [
                    { key: 'stats' as SectionKey, label: t('Stats'), icon: BarChart3 },
                    { key: 'gallery' as SectionKey, label: t('Gallery'), icon: Images },
                    { key: 'team' as SectionKey, label: t('Team'), icon: Users },
                    { key: 'testimonials' as SectionKey, label: t('Testimonials'), icon: MessageSquareQuote },
                    { key: 'faq' as SectionKey, label: t('FAQ'), icon: HelpCircle },
                ],
            },
            {
                id: 'engagement',
                label: t('Engagement & Pages'),
                items: [
                    { key: 'contact' as SectionKey, label: t('Contact'), icon: Mail },
                    { key: 'cta' as SectionKey, label: t('CTA'), icon: Megaphone },
                    { key: 'pricing' as SectionKey, label: t('Pricing'), icon: CreditCard },
                ],
            },
        ],
        [t]
    );

    const filteredGroups = useMemo(() => {
        if (!searchQuery.trim()) return sectionGroups;
        const q = searchQuery.toLowerCase();
        return sectionGroups
            .map((group) => ({
                ...group,
                items: group.items.filter((item) => item.label.toLowerCase().includes(q)),
            }))
            .filter((group) => group.items.length > 0);
    }, [sectionGroups, searchQuery]);

    const getSectionData = (key: string) => {
        return data.config_sections?.sections?.[key] || {};
    };

    const updateSectionData = (key: string, updates: any) => {
        const currentSections = { ...data.config_sections?.sections };
        currentSections[key] = { ...currentSections[key], ...updates };

        setData('config_sections', {
            ...data.config_sections,
            sections: currentSections,
        });
    };

    const updateSectionVisibility = (sectionKey: string, visible: boolean) => {
        setData('config_sections', {
            ...data.config_sections,
            section_visibility: { ...data.config_sections?.section_visibility, [sectionKey]: visible },
        });
    };

    const saveSettings = () => {
        setIsLoading(true);

        post(route('landing-page.store'), {
            preserveScroll: true,
            onSuccess: () => {
                setIsLoading(false);
            },
            onError: (errors) => {
                setIsLoading(false);
                if (errors.message) {
                    toast.error(errors.message);
                } else {
                    toast.error(t('Failed to save settings'));
                }
            },
        });
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('Landing Page Settings') }]}
            pageTitle={t('Landing Page Settings')}
            pageDescription={t('Configure and customize the landing page sections, content, and appearance.')}
            pageActions={
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowPreview((prev) => !prev)}
                        className="hidden xl:inline-flex px-3"
                    >
                        {showPreview ? (
                            <>
                                <PanelRightClose className="h-4 w-4 mr-2" />
                                <span>{t('Hide Preview')}</span>
                            </>
                        ) : (
                            <>
                                <PanelRightOpen className="h-4 w-4 mr-2" />
                                <span>{t('Show Preview')}</span>
                            </>
                        )}
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(route('landing.page'), '_blank')}
                        className="px-2.5 sm:px-3"
                    >
                        <Eye className="h-4 w-4 sm:mr-2" />
                        <span className="hidden sm:inline">{t('View Landing Page')}</span>
                        <span className="inline sm:hidden">{t('View')}</span>
                    </Button>
                    {auth.user?.permissions?.includes('edit-landing-page') && (
                        <Button
                            onClick={saveSettings}
                            disabled={isLoading}
                            size="sm"
                            className="px-2.5 sm:px-3"
                        >
                            <Save className="h-4 w-4 sm:mr-2" />
                            <span className="hidden sm:inline">{isLoading ? t('Saving...') : t('Save Changes')}</span>
                            <span className="inline sm:hidden">{isLoading ? t('Saving...') : t('Save')}</span>
                        </Button>
                    )}
                </div>
            }
        >
            <Head title={t('Landing Page Settings')} />

            <div className="flex flex-col xl:block gap-4 xl:space-y-4 w-full min-w-0 h-[calc(100vh-9.5rem)] xl:h-auto overflow-hidden xl:overflow-visible">
                {/* Mobile / Tablet Editor vs Preview Switcher */}
                <div className="flex xl:hidden shrink-0 items-center justify-between gap-2 p-1 rounded-xl bg-muted/60 border border-border/80">
                    <button
                        type="button"
                        onClick={() => setMobileView('editor')}
                        className={cn(
                            'flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all duration-200',
                            mobileView === 'editor'
                                ? 'bg-background text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        {t('Section Editor')}
                    </button>
                    <button
                        type="button"
                        onClick={() => setMobileView('preview')}
                        className={cn(
                            'flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5',
                            mobileView === 'preview'
                                ? 'bg-background text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <Eye className="h-4 w-4" />
                        <span>{t('Live Preview')}</span>
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-start min-w-0 w-full flex-1 min-h-0 overflow-hidden xl:flex-none xl:overflow-visible">
                    {/* Left Sidebar Navigation */}
                    <aside
                        className={cn(
                            'w-full lg:w-64 flex-shrink-0 min-w-0 lg:sticky lg:top-4',
                            mobileView === 'preview' ? 'hidden xl:block' : 'block'
                        )}
                    >
                        <div className="bg-card border border-border/80 shadow-sm rounded-xl p-3">
                            {/* Search Sections */}
                            <div className="relative mb-3">
                                <Search className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
                                <input
                                    type="text"
                                    placeholder={t('Search sections...')}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full ltr:pl-9 ltr:pr-8 rtl:pr-9 rtl:pl-8 py-2 text-sm bg-muted/40 hover:bg-muted/60 focus:bg-background border border-border/80 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-lg outline-none transition-all duration-200 text-foreground placeholder-muted-foreground/50"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        className="absolute ltr:right-2.5 rtl:left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>

                            {/* Grouped Navigation List */}
                            <div className="max-h-[210px] lg:max-h-[calc(100vh-14rem)] overflow-y-auto scrollbar-hover-only pr-1 space-y-4">
                                {filteredGroups.map((group) => (
                                    <div key={group.id} className="space-y-1">
                                        <div className="pt-2 pb-1 first:pt-0">
                                            <span className="text-xs font-semibold tracking-wide text-muted-foreground/75 px-3 block">
                                                {group.label}
                                            </span>
                                        </div>
                                        {group.items.map((item) => {
                                            const Icon = item.icon;
                                            const isActive = activeSection === item.key;

                                            return (
                                                <button
                                                    key={item.key}
                                                    type="button"
                                                    onClick={() => setActiveSection(item.key)}
                                                    className={cn(
                                                        'w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold transition-all duration-200 ltr:text-left rtl:text-right outline-none ltr:border-l-[3px] rtl:border-r-[3px] ltr:border-r-0 rtl:border-l-0 rounded-lg',
                                                        isActive
                                                            ? 'bg-primary/10 text-primary border-primary ltr:rounded-r-lg ltr:rounded-l-none rtl:rounded-l-lg rtl:rounded-r-none'
                                                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 border-transparent'
                                                    )}
                                                >
                                                    <Icon
                                                        className={cn('h-4 w-4 flex-shrink-0 transition-transform duration-200', {
                                                            'scale-110 text-primary': isActive,
                                                        })}
                                                    />
                                                    <span className="truncate">{item.label}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                ))}

                                {filteredGroups.length === 0 && (
                                    <div className="py-8 px-4 text-center text-muted-foreground">
                                        <Search className="h-7 w-7 mx-auto mb-2 opacity-30" />
                                        <p className="text-xs font-semibold">{t('No sections found')}</p>
                                        <p className="text-[11px] opacity-70 mt-1">{t('Try adjusting your query')}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </aside>

                    {/* Center Section Form Content */}
                    <main
                        className={cn(
                            'flex-1 min-w-0 w-full min-h-0 h-full xl:h-auto overflow-y-auto xl:overflow-visible pr-1 xl:pr-0',
                            mobileView === 'preview' ? 'hidden xl:block' : 'block'
                        )}
                    >
                        {activeSection === 'general' && (
                            <General
                                data={data}
                                updateSectionData={(field, value) => setData(field, value)}
                            />
                        )}

                        {activeSection === 'hero' && (
                            <Hero
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'about' && (
                            <About
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'features' && (
                            <Features
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'header' && (
                            <Header
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                                customPages={customPages || []}
                            />
                        )}

                        {activeSection === 'stats' && (
                            <Stats
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'modules' && (
                            <Modules
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'user_journey' && (
                            <UserJourney
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'benefits' && (
                            <Benefits
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'gallery' && (
                            <Gallery
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'team' && (
                            <Team
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'testimonials' && (
                            <Testimonials
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'faq' && (
                            <Faq
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'contact' && (
                            <Contact
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'cta' && (
                            <CTA
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'footer' && (
                            <Footer
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                                customPages={customPages || []}
                            />
                        )}

                        {activeSection === 'order' && (
                            <Order
                                data={data}
                                setData={setData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}

                        {activeSection === 'colors' && (
                            <Colors
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                                setData={setData}
                            />
                        )}

                        {activeSection === 'pricing' && (
                            <Pricing
                                data={data}
                                getSectionData={getSectionData}
                                updateSectionData={updateSectionData}
                                updateSectionVisibility={updateSectionVisibility}
                            />
                        )}
                    </main>

                    {/* Right Live Preview Browser Frame */}
                    {(showPreview || mobileView === 'preview') && (
                        <aside
                            className={cn(
                                'w-full xl:w-[360px] 2xl:w-[400px] flex-shrink-0 xl:sticky xl:top-4 min-h-0 overflow-y-auto xl:overflow-visible',
                                mobileView === 'preview' ? 'flex-1 block' : 'hidden xl:block',
                                !showPreview && 'xl:hidden'
                            )}
                        >
                            <div className="rounded-xl border border-border/80 bg-card shadow-sm overflow-hidden">
                                {/* Browser Mockup Toolbar */}
                                <div className="flex items-center justify-between gap-2 px-3 py-2.5 border-b border-border/80 bg-muted/40">
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                                        <span className="ltr:ml-2 rtl:mr-2 text-xs font-medium text-muted-foreground truncate max-w-[130px]">
                                            {t('Live Preview')}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => setPreviewDevice('desktop')}
                                            title={t('Desktop View')}
                                            className={cn(
                                                'p-1.5 rounded-md transition-colors',
                                                previewDevice === 'desktop'
                                                    ? 'bg-background text-foreground shadow-sm'
                                                    : 'text-muted-foreground hover:text-foreground'
                                            )}
                                        >
                                            <Monitor className="h-3.5 w-3.5" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPreviewDevice('mobile')}
                                            title={t('Mobile View')}
                                            className={cn(
                                                'p-1.5 rounded-md transition-colors',
                                                previewDevice === 'mobile'
                                                    ? 'bg-background text-foreground shadow-sm'
                                                    : 'text-muted-foreground hover:text-foreground'
                                            )}
                                        >
                                            <Smartphone className="h-3.5 w-3.5" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => window.open(route('landing.page'), '_blank')}
                                            title={t('Open in new tab')}
                                            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </div>

                                {/* Preview Viewport */}
                                <div className="p-3 bg-muted/20 max-h-[calc(100vh-11rem)] overflow-y-auto">
                                    <div
                                        className={cn(
                                            'w-full mx-auto transition-all duration-300 rounded-lg overflow-hidden border border-border/60 bg-background shadow-sm',
                                            previewDevice === 'mobile' ? 'max-w-[375px]' : 'max-w-full'
                                        )}
                                    >
                                        <LandingPreview settings={data} previewDevice={previewDevice} />
                                    </div>
                                </div>
                            </div>
                        </aside>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}