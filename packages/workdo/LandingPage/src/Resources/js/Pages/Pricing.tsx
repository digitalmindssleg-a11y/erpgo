import { Head, router, usePage } from '@inertiajs/react';
import Header from './components/Header';
import Footer from './components/Footer';
import { getAdminSetting, getImagePath, formatAdminCurrency } from '@/utils/helpers';
import { useState } from 'react';
import CookieConsent from "@/components/cookie-consent";
import { useTranslation } from 'react-i18next';
import { BrandProvider, useBrand } from '@/contexts/brand-context';
import { Check, Sparkles, X } from 'lucide-react';
import { LandingBackground, getLandingBackgroundStyle } from './components/LandingBackground';
import { hexToRgba } from './components/utils';

interface Plan {
    id: number;
    name: string;
    description?: string;
    package_price_monthly: number;
    package_price_yearly: number;
    number_of_users: number;
    storage_limit: number;
    modules: string[];
    free_plan: boolean;
    trial: boolean;
    trial_days: number;
    orders_count?: number;
}

interface Module {
    module: string;
    alias: string;
    image?: string;
    monthly_price?: number;
    yearly_price?: number;
}

interface PricingProps {
    plans?: Plan[];
    activeModules?: Module[];
    settings?: any;
    filters?: {
        search?: string;
        category?: string;
        price?: string;
        price_type?: string;
        sort?: string;
    };
}

function PricingContent(props: PricingProps) {
    const { settings: brandSettings } = useBrand();
    const { t } = useTranslation();
    const favicon = getAdminSetting('favicon');
    const faviconUrl = favicon ? getImagePath(favicon) : null;
    const { adminAllSetting, auth } = usePage().props as any;
    const plans = props.plans || [];
    const activeModules = props.activeModules || [];
    const settings = { ...props.settings, is_authenticated: (auth?.user?.id !== undefined && auth?.user?.id !== null) };
    const filters = props.filters || {};
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const pricingSettings = settings?.config_sections?.sections?.pricing || {};
    
    const [priceType, setPriceType] = useState(pricingSettings.default_price_type || 'monthly');

    // Find the plan with the highest order count for "Most Popular" badge
    const mostPopularPlanId = plans.length > 0 
        ? plans.reduce((prev, current) => 
            (current.orders_count || 0) > (prev.orders_count || 0) ? current : prev
          ).id
        : null;

    const dir = brandSettings?.layoutDirection === 'rtl' ? 'rtl' : 'ltr';
    const isDark = brandSettings?.themeMode === 'dark';
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const primaryColor = colors.primary || '#10b77f';
    const secondaryColor = colors.secondary || primaryColor;
    const accentColor = colors.accent || primaryColor;

    const rawTitle = pricingSettings.title || t('Subscription Setting');
    const titleWords = rawTitle.trim().split(/\s+/);
    const renderFormattedTitle = () => {
        if (titleWords.length <= 2) {
            return bgType === 'solid' ? (
                <span style={{ color: primaryColor }}>{rawTitle}</span>
            ) : (
                <span
                    className="bg-clip-text text-transparent"
                    style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                >
                    {rawTitle}
                </span>
            );
        }
        const splitIndex = Math.max(1, titleWords.length - 2);
        return (
            <>
                <span>{titleWords.slice(0, splitIndex).join(' ')} </span>
                {bgType === 'solid' ? (
                    <span style={{ color: primaryColor }}>{titleWords.slice(splitIndex).join(' ')}</span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent"
                        style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                    >
                        {titleWords.slice(splitIndex).join(' ')}
                    </span>
                )}
            </>
        );
    };

    const primaryButtonStyle =
        bgType === 'gradient'
            ? {
                  backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                  boxShadow: `0 10px 24px -8px ${hexToRgba(primaryColor, 0.45)}`
              }
            : {
                  backgroundColor: primaryColor,
                  boxShadow: `0 10px 24px -8px ${hexToRgba(primaryColor, 0.4)}`
              };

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
            <Head title="Pricing" >
                {faviconUrl && <link rel="icon" type="image/x-icon" href={faviconUrl} />}
            </Head>

            <LandingBackground colors={colors} isDark={isDark} />

            <div className="relative z-10">
            <Header settings={settings} />

            <main className="min-h-screen bg-transparent py-16 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 tracking-tight leading-[1.15]">
                            {renderFormattedTitle()}
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            {pricingSettings.subtitle || t('Choose the perfect subscription plan for your business needs')}
                        </p>
                    </div>

                    {/* Monthly/Yearly Toggle */}
                    {pricingSettings.show_monthly_yearly_toggle === true && (
                        <div className="flex items-center justify-center mb-10">
                            <div className="inline-flex items-center p-1.5 rounded-full bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border border-gray-200/80 dark:border-zinc-800/80 shadow-sm">
                                <button
                                    type="button"
                                    onClick={() => setPriceType('monthly')}
                                    className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                                        priceType === 'monthly'
                                            ? 'text-white shadow-md'
                                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                                    }`}
                                    style={priceType === 'monthly' ? primaryButtonStyle : undefined}
                                >
                                    {t("Monthly")}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPriceType('yearly')}
                                    className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                                        priceType === 'yearly'
                                            ? 'text-white shadow-md'
                                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                                    }`}
                                    style={priceType === 'yearly' ? primaryButtonStyle : undefined}
                                >
                                    {t("Yearly")}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Pre-Package Subscription Layout */}
                    {pricingSettings.show_pre_package === true && plans.length > 0 ? (
                        <div className="space-y-6 pt-6">
                            {/* Desktop View: Original Grid/Comparison Layout */}
                            <div className="hidden md:block overflow-x-auto pb-4 pt-8">
                                <div className="space-y-6">
                                    {/* Plans Header Cards */}
                                    <div className="grid gap-6" style={{ gridTemplateColumns: `300px repeat(${plans.length}, 280px)`, minWidth: `${300 + (plans.length * 280) + ((plans.length - 1) * 24)}px` }}>
                                        {/* Features Header */}
                                        <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 border border-gray-200/80 dark:border-zinc-800/80 shadow-sm sticky left-0 rtl:left-auto rtl:right-0 z-20 flex items-center justify-center">
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{t("Features")}</h3>
                                        </div>

                                        {/* Plan Header Cards */}
                                        {plans.map((plan) => {
                                            const isPopular = plan.id === mostPopularPlanId && plans.length > 1;
                                            return (
                                            <div
                                                key={plan.id}
                                                className={`relative rounded-2xl sm:rounded-3xl p-6 border bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${isPopular
                                                    ? 'border-2'
                                                    : 'border-gray-200/80 dark:border-zinc-800/80 shadow-sm'
                                                    }`}
                                                style={isPopular ? {
                                                    borderColor: primaryColor,
                                                    boxShadow: `0 18px 40px -14px ${hexToRgba(primaryColor, 0.28)}`
                                                } : {}}
                                            >
                                                {isPopular && (
                                                    <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 z-10">
                                                        <div
                                                            className="inline-flex items-center gap-1.5 text-white px-4 py-1.5 text-xs font-bold shadow-lg rounded-full whitespace-nowrap"
                                                            style={primaryButtonStyle}
                                                        >
                                                            <Sparkles className="h-3.5 w-3.5" />
                                                            <span>{t("Most Popular")}</span>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="text-center space-y-4">
                                                    <div>
                                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">{plan.name}</h3>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">{plan.description}</p>
                                                    </div>

                                                    <div className="space-y-2">
                                                        {plan.free_plan ? (
                                                            <div>
                                                                <div className="text-5xl font-black mb-1" style={{ color: colors.primary }}>
                                                                    {t("Free")}
                                                                </div>
                                                                <div className="font-semibold" style={{ color: colors.primary }}>
                                                                    {t("Forever")}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div>
                                                                <div className="flex items-baseline justify-center space-x-1 rtl:space-x-reverse mb-2">
                                                                    <span className="text-5xl font-black text-gray-900 dark:text-gray-100">
                                                                        {priceType === 'monthly' ? formatAdminCurrency(plan.package_price_monthly) : formatAdminCurrency(plan.package_price_yearly)}
                                                                    </span>
                                                                    <span className="text-xl text-gray-500 dark:text-gray-400 font-semibold">
                                                                        /{priceType === 'monthly' ? 'mo' : 'yr'}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="space-y-3 py-4">
                                                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: colors.primary }}></div>
                                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                                {plan.number_of_users === -1 ? 'Unlimited users' : `${plan.number_of_users} users`}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: colors.primary }}></div>
                                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                                {Math.round(plan.storage_limit / (1024 * 1024))}{t("GB storage")}
                                                            </span>
                                                        </div>
                                                        {plan.trial && (
                                                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                                <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></div>
                                                                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                                                                    {plan.trial_days}{t("d trial")}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            );
                                        })}
                                    </div>

                                    {/* Features Comparison Row */}
                                    <div className="grid gap-6" style={{ gridTemplateColumns: `300px repeat(${plans.length}, 280px)`, minWidth: `${300 + (plans.length * 280) + ((plans.length - 1) * 24)}px` }}>
                                        {/* All Modules List Card */}
                                        <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 border border-gray-200/80 dark:border-zinc-800/80 shadow-sm sticky left-0 rtl:left-auto rtl:right-0 z-20">
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-center py-2 h-10 border-b border-gray-200 dark:border-zinc-800 mb-3">
                                                    <span className="text-gray-900 dark:text-gray-100 font-semibold text-sm">
                                                        {t("Features")}
                                                    </span>
                                                </div>
                                                {activeModules.map((module) => (
                                                    <div key={module.module} className="flex items-center justify-center py-2 h-10">
                                                        <span className="text-gray-700 dark:text-gray-300 capitalize text-sm">
                                                            {module.alias}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Plan Feature Status Cards */}
                                        {plans.map((plan) => {
                                            const enabledAddOns = activeModules.filter(module => plan.modules?.includes(module.module));
                                            const totalAddOns = activeModules.length;

                                            return (
                                                <div key={plan.id} className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 border border-gray-200/80 dark:border-zinc-800/80 shadow-sm">
                                                    <div className="space-y-3">
                                                        <div className="flex items-center justify-center py-2 h-10 border-b border-gray-200/70 dark:border-zinc-800 mb-3">
                                                            <span className="text-gray-900 dark:text-gray-100 font-semibold text-sm">
                                                                {enabledAddOns.length}/{totalAddOns} {t("Enabled")}
                                                            </span>
                                                        </div>
                                                        {activeModules.map((module) => (
                                                            <div key={module.module} className="flex items-center justify-center py-2 h-10">
                                                                {plan.modules?.includes(module.module) ? (
                                                                    <div
                                                                        className="inline-flex items-center justify-center w-6 h-6 rounded-full"
                                                                        style={{ backgroundColor: hexToRgba(primaryColor, 0.14), color: primaryColor }}
                                                                    >
                                                                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                                                                    </div>
                                                                ) : (
                                                                    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-400 dark:text-gray-500">
                                                                        <X className="w-3.5 h-3.5" />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ))}
                                                        <div className="pt-4 border-t border-gray-200/70 dark:border-zinc-800 space-y-2.5">
                                                            <button
                                                                type="button"
                                                                className="w-full py-2.5 px-4 rounded-xl text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                                                                style={primaryButtonStyle}
                                                                onClick={() => router.visit(settings?.is_authenticated ? route('dashboard') : route('register'))}
                                                            >
                                                                {settings?.is_authenticated ? t('Go to Dashboard') : t('Get Started')}
                                                            </button>
                                                            {plan.trial && !settings?.is_authenticated && (
                                                                <button
                                                                    type="button"
                                                                    className="w-full py-2.5 px-4 rounded-xl border font-semibold transition-colors bg-white/80 dark:bg-zinc-900/80 hover:bg-gray-50 dark:hover:bg-zinc-800 cursor-pointer"
                                                                    style={{ borderColor: hexToRgba(primaryColor, 0.45), color: primaryColor }}
                                                                    onClick={() => router.visit(route('register'))}
                                                                >
                                                                    {t("Start Trial")} ({plan.trial_days}d)
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Mobile View: Merged Plan Cards */}
                            <div className="md:hidden space-y-12 pt-8">
                                {plans.map((plan) => {
                                    const isPopular = plan.id === mostPopularPlanId && plans.length > 1;
                                    return (
                                    <div
                                        key={plan.id}
                                        className={`relative rounded-2xl sm:rounded-3xl border bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl ${isPopular ? 'border-2' : 'border-gray-200/80 dark:border-zinc-800/80 shadow-sm'
                                            }`}
                                        style={isPopular ? {
                                            borderColor: primaryColor,
                                            boxShadow: `0 18px 40px -14px ${hexToRgba(primaryColor, 0.28)}`
                                        } : {}}
                                    >
                                        {isPopular && (
                                            <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 z-10">
                                                <div
                                                    className="inline-flex items-center gap-1.5 text-white px-4 py-1.5 text-xs font-bold shadow-lg rounded-full whitespace-nowrap"
                                                    style={primaryButtonStyle}
                                                >
                                                    <Sparkles className="h-3.5 w-3.5" />
                                                    <span>{t("Most Popular")}</span>
                                                </div>
                                            </div>
                                        )}

                                        <div className="p-6 space-y-6">
                                            {/* Header Section (Same as Desktop) */}
                                            <div className="text-center space-y-4">
                                                <div>
                                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">{plan.name}</h3>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">{plan.description}</p>
                                                </div>

                                                <div className="py-2">
                                                    {plan.free_plan ? (
                                                        <div className="text-4xl font-black" style={{ color: colors.primary }}>{t("Free")}</div>
                                                    ) : (
                                                        <div className="flex items-baseline justify-center space-x-1 rtl:space-x-reverse">
                                                            <span className="text-5xl font-black text-gray-900 dark:text-gray-100">
                                                                {priceType === 'monthly' ? formatAdminCurrency(plan.package_price_monthly) : formatAdminCurrency(plan.package_price_yearly)}
                                                            </span>
                                                            <span className="text-gray-500 dark:text-gray-400 font-semibold">/{priceType === 'monthly' ? t('mo') : t('yr')}</span>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Limitations */}
                                                <div className="flex flex-col items-center space-y-2 pb-4 border-b border-gray-100 dark:border-zinc-800">
                                                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }}></div>
                                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                            {plan.number_of_users === -1 ? 'Unlimited users' : `${plan.number_of_users} users`}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }}></div>
                                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                            {Math.round(plan.storage_limit / (1024 * 1024))}{t("GB storage")}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Comparison Section (Mix both cards) */}
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between px-2 pb-2 border-b border-gray-100 dark:border-zinc-800">
                                                    <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{t("Features")}</span>
                                                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                                                        {activeModules.filter(m => plan.modules?.includes(m.module)).length}/{activeModules.length} {t("Enabled")}
                                                    </span>
                                                </div>
                                                <div className="grid grid-cols-1 gap-3">
                                                    {activeModules.map((module) => (
                                                        <div key={module.module} className="flex items-center space-x-3 rtl:space-x-reverse">
                                                            {plan.modules?.includes(module.module) ? (
                                                                <div
                                                                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                                                                    style={{ backgroundColor: hexToRgba(primaryColor, 0.14), color: primaryColor }}
                                                                >
                                                                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                                                                </div>
                                                            ) : (
                                                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-gray-400 dark:text-gray-500">
                                                                    <X className="w-3.5 h-3.5" />
                                                                </div>
                                                            )}
                                                            <span className={`text-sm ${plan.modules?.includes(module.module) ? 'text-gray-700 dark:text-gray-300 font-medium' : 'text-gray-400 dark:text-gray-500'}`}>
                                                                {module.alias}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="pt-4 space-y-3">
                                                <button
                                                    type="button"
                                                    className="w-full py-3.5 px-4 rounded-xl text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                                                    style={primaryButtonStyle}
                                                    onClick={() => router.visit(settings?.is_authenticated ? route('dashboard') : route('register'))}
                                                >
                                                    {settings?.is_authenticated ? t('Go to Dashboard') : t('Get Started')}
                                                </button>
                                                {plan.trial && !settings?.is_authenticated && (
                                                    <button
                                                        type="button"
                                                        className="w-full py-3.5 px-4 rounded-xl border font-semibold transition-colors bg-white/80 dark:bg-zinc-900/80 hover:bg-gray-50 dark:hover:bg-zinc-800 active:scale-[0.98] cursor-pointer"
                                                        style={{ borderColor: hexToRgba(primaryColor, 0.45), color: primaryColor }}
                                                        onClick={() => router.visit(route('register'))}
                                                    >
                                                        {t("Start Trial")} ({plan.trial_days}d)
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                                <svg className="w-12 h-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{t("No Plans Available")}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{pricingSettings.empty_message || t('Check back later for new pricing plans.')}</p>
                        </div>
                    )}
                </div>
            </main>
            
            <Footer settings={settings} />
            </div>

            <CookieConsent settings={adminAllSetting || {}} />
        </div>
    );
}

export default function Pricing(props: PricingProps) {
    return (
        <BrandProvider>
            <PricingContent {...props} />
        </BrandProvider>
    );
}