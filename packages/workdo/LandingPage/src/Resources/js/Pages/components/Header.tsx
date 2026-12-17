import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, router } from '@inertiajs/react';
import { getAdminSetting, getImagePath } from '@/utils/helpers';
import { useTranslation } from 'react-i18next';
import { hexToRgba } from './utils';

interface HeaderProps {
    settings?: any;
}

const HEADER_VARIANTS = {
    header1: {
        nav: 'z-50 transition-all duration-300',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        wrapper: 'flex justify-between items-center min-h-16 py-2.5 gap-4',
        logo: 'text-2xl font-bold tracking-tight lg:max-w-[180px] max-w-[140px] shrink-0 transition-transform duration-200 hover:scale-[1.02]',
        desktop: 'hidden lg:flex items-center space-x-1 rtl:space-x-reverse xl:space-x-2 xl:rtl:space-x-reverse max-w-full whitespace-nowrap shrink min-w-0 py-1',
        mobile: 'lg:hidden text-gray-600 dark:text-gray-300 p-2 rounded-xl hover:bg-gray-100/80 dark:hover:bg-zinc-800/80 transition-colors',
        mobileMenu: 'lg:hidden border-t border-gray-200/80 dark:border-zinc-800/80 shadow-lg'
    },
    floating: {
        nav: 'bg-transparent z-50 px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3.5 transition-all duration-300',
        container: 'max-w-7xl mx-auto rounded-2xl md:rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300',
        wrapper: 'flex justify-between items-center min-h-12 gap-3 sm:gap-4',
        logo: 'text-xl sm:text-2xl font-bold tracking-tight lg:max-w-[180px] max-w-[140px] shrink-0 transition-transform duration-200 hover:scale-[1.02]',
        desktop: 'hidden lg:flex items-center space-x-1 rtl:space-x-reverse xl:space-x-2 xl:rtl:space-x-reverse max-w-full whitespace-nowrap shrink min-w-0 py-1',
        mobile: 'lg:hidden text-gray-600 dark:text-gray-300 p-2 rounded-xl hover:bg-gray-100/80 dark:hover:bg-zinc-800/80 transition-colors',
        mobileMenu: 'lg:hidden mt-2 mx-auto max-w-7xl rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-2xl'
    },
    header2: {
        nav: 'z-50 transition-all duration-300',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        wrapper: 'flex flex-col items-center py-4 space-y-4 sm:py-5 sm:space-y-4',
        logo: 'text-3xl font-bold tracking-tight transition-transform duration-200 hover:scale-[1.02]',
        desktop: 'hidden lg:flex items-center space-x-1.5 rtl:space-x-reverse bg-gray-100/70 dark:bg-zinc-800/70 backdrop-blur-md px-5 py-2 rounded-full border border-gray-200/60 dark:border-zinc-700/60 max-w-full whitespace-nowrap shadow-sm',
        mobile: 'lg:hidden text-gray-600 dark:text-gray-300 p-2 transition-colors absolute top-4 right-4 rtl:right-auto rtl:left-4 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl',
        mobileMenu: 'lg:hidden border-t border-gray-200 dark:border-zinc-800 w-full shadow-lg'
    },
    header3: {
        nav: 'z-50 transition-all duration-300',
        container: 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
        wrapper: 'flex justify-between items-center min-h-14 py-2 gap-4',
        logo: 'text-xl font-bold tracking-tight shrink-0 transition-transform duration-200 hover:scale-[1.02]',
        desktop: 'hidden lg:flex items-center space-x-1 rtl:space-x-reverse xl:space-x-2 xl:rtl:space-x-reverse max-w-full whitespace-nowrap shrink min-w-0 py-1',
        mobile: 'lg:hidden text-gray-600 dark:text-gray-300 p-2 transition-colors hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl',
        mobileMenu: 'lg:hidden border-t border-gray-200 dark:border-zinc-800 shadow-lg'
    },
    header4: {
        nav: 'bg-transparent left-0 right-0 z-50 transition-all duration-300',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        wrapper: 'flex justify-between items-center min-h-20 py-3.5 gap-4',
        logo: 'text-2xl font-bold tracking-tight shrink-0 transition-transform duration-200 hover:scale-[1.02]',
        desktop: 'hidden lg:flex items-center space-x-1 rtl:space-x-reverse xl:space-x-2 xl:rtl:space-x-reverse max-w-full whitespace-nowrap shrink min-w-0 py-1',
        mobile: 'lg:hidden text-gray-700 dark:text-gray-200 p-2 transition-colors hover:bg-black/5 dark:hover:bg-white/10 rounded-xl',
        mobileMenu: 'lg:hidden border-t border-gray-200/60 dark:border-zinc-800/60 shadow-2xl'
    },
    header5: {
        nav: 'z-50 transition-all duration-300',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        wrapper: 'flex justify-between items-center min-h-20 py-3.5 gap-4',
        logo: 'text-2xl font-bold tracking-tight shrink-0 transition-transform duration-200 hover:scale-[1.02]',
        desktop: 'hidden lg:flex items-center space-x-1 rtl:space-x-reverse xl:space-x-2 xl:rtl:space-x-reverse max-w-full whitespace-nowrap shrink min-w-0 py-1',
        mobile: 'lg:hidden p-2 transition-colors rounded-xl',
        mobileMenu: 'lg:hidden border-t border-white/20 shadow-xl'
    }
};

export default function Header({ settings }: HeaderProps) {
    const sectionData = settings?.config_sections?.sections?.header || {};
    const { t } = useTranslation();
    const variant = sectionData.variant || 'header1';
    const config = HEADER_VARIANTS[variant as keyof typeof HEADER_VARIANTS] || HEADER_VARIANTS.header1;

    const isSticky = sectionData.sticky !== false;
    const isTransparent = sectionData.transparent === true;
    const hasBlur = sectionData.blur_effect !== false;
    const showLogin = sectionData.show_login !== false;
    const buttonStyle = sectionData.button_style || 'gradient';

    const companyName = sectionData.company_name || settings?.company_name || 'ERPGo SaaS';
    const isAuthenticated = settings?.is_authenticated;
    const ctaText = sectionData.cta_text?.trim() || t('Get Started');
    const loginText = sectionData.login_text?.trim() || t('Sign In');
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isInsidePreview, setIsInsidePreview] = useState(false);
    const [isMobilePreview, setIsMobilePreview] = useState(false);
    const navRef = useRef<HTMLElement | null>(null);
    const moreRef = useRef<HTMLDivElement | null>(null);
    const headerRowRef = useRef<HTMLDivElement | null>(null);
    const logoRef = useRef<HTMLAnchorElement | null>(null);
    const actionsRef = useRef<HTMLDivElement | null>(null);
    const measureContainerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const previewRoot = navRef.current?.closest('[data-landing-preview="true"]') as HTMLElement | null;
        let previewObserver: MutationObserver | null = null;
        if (previewRoot) {
            setIsInsidePreview(true);
            const syncPreviewState = () => {
                setIsMobilePreview(previewRoot.getAttribute('data-preview-device') === 'mobile');
                setIsScrolled(previewRoot.getAttribute('data-preview-scrolled') === 'true');
            };
            syncPreviewState();
            previewObserver = new MutationObserver(syncPreviewState);
            previewObserver.observe(previewRoot, {
                attributes: true,
                attributeFilter: ['data-preview-device', 'data-preview-scrolled'],
            });
        }

        let scrollParent: HTMLElement | null = navRef.current?.parentElement || null;
        while (scrollParent && scrollParent !== document.body) {
            const style = window.getComputedStyle(scrollParent);
            if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
                break;
            }
            scrollParent = scrollParent.parentElement;
        }
        if (scrollParent === document.body) {
            scrollParent = null;
        }

        const handleScroll = () => {
            if (previewRoot) {
                const topOffset = parseFloat(previewRoot.style.getPropertyValue('--preview-sticky-top') || '0');
                setIsScrolled(topOffset > 16 || (scrollParent ? scrollParent.scrollTop > 16 : false) || window.scrollY > 16);
                return;
            }
            setIsScrolled(window.scrollY > 16);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        scrollParent?.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => {
            previewObserver?.disconnect();
            window.removeEventListener('scroll', handleScroll);
            scrollParent?.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const themeMode = getAdminSetting('themeMode') || 'light';
    const isDark =
        (typeof document !== 'undefined' &&
            (document.documentElement.classList.contains('dark') ||
                document.documentElement.getAttribute('data-theme') === 'dark')) ||
        themeMode === 'dark';
    const logoKey = isDark ? 'logo_light' : 'logo_dark';
    const logoPath = getAdminSetting(logoKey);
    const logoUrl = logoPath ? getImagePath(logoPath) : null;

    const navigationItems = sectionData.navigation_items || [];
    const customPages = settings?.custom_pages || [];
    const customPageItems = customPages.map((page: any) => ({
        text: page.title,
        href: `/page/${page.slug}`,
        target: '_self'
    }));

    const allNavigationItems = [...navigationItems, ...customPageItems];
    const allNavLinks = [
        ...allNavigationItems,
        ...(sectionData?.enable_pricing_link !== false
            ? [{ text: t('Pricing'), href: route('pricing.page'), target: '_self', isPricing: true }]
            : []),
    ];

    const [visibleCount, setVisibleCount] = useState<number>(allNavLinks.length);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (!moreRef.current || !moreRef.current.contains(target)) {
                setIsMoreOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const calculateVisibleLinks = useCallback(() => {
        if (!measureContainerRef.current || !headerRowRef.current) return;

        const rowWidth = headerRowRef.current.getBoundingClientRect().width || 0;
        if (rowWidth <= 0) return;

        const spans = Array.from(measureContainerRef.current.children) as HTMLElement[];
        const moreSpan = spans.find((el) => el.hasAttribute('data-nav-more'));
        const linkSpans = spans.filter((el) => el.hasAttribute('data-nav-name'));

        if (linkSpans.length === 0) {
            setVisibleCount(0);
            return;
        }

        const isStackedCenter = variant === 'header2';
        const logoWidth = isStackedCenter ? 0 : (logoRef.current?.getBoundingClientRect().width || 140);
        const actionsWidth = actionsRef.current?.getBoundingClientRect().width || 180;

        const availableWidth = isStackedCenter
            ? Math.max(0, rowWidth - actionsWidth - 72)
            : Math.max(0, rowWidth - logoWidth - actionsWidth - 64);

        const isXl = typeof window !== 'undefined' && window.innerWidth >= 1280;
        const navGap = isXl ? 8 : 4;
        const moreWidth = (moreSpan?.getBoundingClientRect().width || 78) + navGap;

        const linkWidths = linkSpans.map((el) => (el.getBoundingClientRect().width || 60) + navGap);
        const totalAllWidth = linkWidths.reduce((sum, w) => sum + w, 0);

        if (totalAllWidth <= availableWidth) {
            setVisibleCount((prev) => (prev !== allNavLinks.length ? allNavLinks.length : prev));
            return;
        }

        let accumulated = moreWidth;
        let count = 0;

        for (let i = 0; i < linkWidths.length; i++) {
            if (accumulated + linkWidths[i] <= availableWidth) {
                accumulated += linkWidths[i];
                count++;
            } else {
                break;
            }
        }

        setVisibleCount((prev) => (prev !== count ? count : prev));
    }, [allNavLinks.length, variant]);

    useEffect(() => {
        calculateVisibleLinks();

        const resizeObserver = new ResizeObserver(() => {
            calculateVisibleLinks();
        });

        if (headerRowRef.current) resizeObserver.observe(headerRowRef.current);
        if (logoRef.current) resizeObserver.observe(logoRef.current);
        if (actionsRef.current) resizeObserver.observe(actionsRef.current);
        window.addEventListener('resize', calculateVisibleLinks);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('resize', calculateVisibleLinks);
        };
    }, [calculateVisibleLinks]);

    const visibleNavLinks = allNavLinks.slice(0, visibleCount);
    const overflowNavLinks = allNavLinks.slice(visibleCount);

    const isGradientHeader = variant === 'header5' && !(isTransparent && !isScrolled);

    const resolveNavHref = (href?: string) =>
        href?.startsWith('/page/') ? route('custom-page.show', href.replace('/page/', '')) : href || '#';

    const renderNavItems = (isMobile = false) => {
        const useLightText = isMobile ? variant === 'header5' : isGradientHeader;
        const textColor = useLightText ? 'text-white/90 hover:text-white' : 'text-gray-700 dark:text-gray-200';
        const hoverBg = variant === 'header2'
            ? 'hover:bg-white dark:hover:bg-zinc-900 hover:shadow-sm'
            : useLightText
                ? 'hover:bg-white/15'
                : 'hover:bg-gray-100/80 dark:hover:bg-zinc-800/60';

        const itemsToRender = isMobile ? allNavLinks : visibleNavLinks;

        return (
            <>
                {itemsToRender.map((item, idx) => {
                    const href = resolveNavHref(item.href);
                    const itemClass = isMobile
                        ? `block px-4 py-2.5 text-sm font-semibold ${textColor} ${hoverBg} rounded-xl transition-all duration-200`
                        : `${textColor} px-3.5 py-2 text-sm font-medium ${hoverBg} rounded-xl transition-all duration-200 whitespace-nowrap shrink-0`;

                    return item.target === '_blank' ? (
                        <a
                            key={`${item.text}-${idx}`}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={itemClass}
                            onClick={isMobile ? () => setMobileMenuOpen(false) : undefined}
                            onMouseEnter={!isMobile ? (e) => {
                                if (!useLightText) e.currentTarget.style.color = colors.primary;
                            } : undefined}
                            onMouseLeave={!isMobile ? (e) => e.currentTarget.style.color = '' : undefined}
                        >
                            {item.text}
                        </a>
                    ) : (
                        <Link
                            key={`${item.text}-${idx}`}
                            href={href}
                            className={itemClass}
                            onClick={isMobile ? () => setMobileMenuOpen(false) : undefined}
                            onMouseEnter={!isMobile ? (e) => {
                                if (!useLightText) e.currentTarget.style.color = colors.primary;
                            } : undefined}
                            onMouseLeave={!isMobile ? (e) => e.currentTarget.style.color = '' : undefined}
                        >
                            {item.text}
                        </Link>
                    );
                })}

                {!isMobile && overflowNavLinks.length > 0 && (
                    <div className="relative shrink-0 inline-flex items-center" ref={moreRef}>
                        <button
                            type="button"
                            onClick={() => setIsMoreOpen((prev) => !prev)}
                            className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${textColor} ${hoverBg}`}
                            style={isMoreOpen && !useLightText ? { color: colors.primary } : undefined}
                            onMouseEnter={(e) => {
                                if (!useLightText) e.currentTarget.style.color = colors.primary;
                            }}
                            onMouseLeave={(e) => {
                                if (!isMoreOpen) e.currentTarget.style.color = '';
                            }}
                            aria-expanded={isMoreOpen}
                            aria-haspopup="true"
                        >
                            <span>{t('More')}</span>
                            <ChevronDown
                                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${isMoreOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        {isMoreOpen && (
                            <div
                                className={`absolute top-full right-0 rtl:right-auto rtl:left-0 mt-2 w-52 max-h-60 overflow-y-auto rounded-2xl border p-1.5 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150 ${
                                    isDark ? 'border-gray-800' : 'border-gray-100'
                                } ${hasBlur ? 'backdrop-blur-xl' : ''}`}
                                style={{
                                    backgroundColor: hasBlur
                                        ? (isDark ? 'rgba(17, 24, 39, 0.92)' : 'rgba(255, 255, 255, 0.94)')
                                        : (isDark ? '#111827' : '#ffffff'),
                                    ...(hasBlur
                                        ? {
                                              WebkitBackdropFilter: 'blur(20px)',
                                              backdropFilter: 'blur(20px)',
                                          }
                                        : {}),
                                }}
                            >
                                {overflowNavLinks.map((item, idx) => {
                                    const href = resolveNavHref(item.href);
                                    const dropdownItemClass =
                                        'group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-start text-gray-700 dark:text-gray-200';

                                    return item.target === '_blank' ? (
                                        <a
                                            key={`more-${item.text}-${idx}`}
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setIsMoreOpen(false)}
                                            className={dropdownItemClass}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.color = colors.primary;
                                                e.currentTarget.style.backgroundColor = hexToRgba(colors.primary, isDark ? 0.12 : 0.08);
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.color = '';
                                                e.currentTarget.style.backgroundColor = 'transparent';
                                            }}
                                        >
                                            <span className="truncate">{item.text}</span>
                                            <ArrowRight className="h-3.5 w-3.5 opacity-40 ms-2 rtl:rotate-180 shrink-0 transition-all duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:opacity-100" />
                                        </a>
                                    ) : (
                                        <Link
                                            key={`more-${item.text}-${idx}`}
                                            href={href}
                                            onClick={() => setIsMoreOpen(false)}
                                            className={dropdownItemClass}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.color = colors.primary;
                                                e.currentTarget.style.backgroundColor = hexToRgba(colors.primary, isDark ? 0.12 : 0.08);
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.color = '';
                                                e.currentTarget.style.backgroundColor = 'transparent';
                                            }}
                                        >
                                            <span className="truncate">{item.text}</span>
                                            <ArrowRight className="h-3.5 w-3.5 opacity-40 ms-2 rtl:rotate-180 shrink-0 transition-all duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:opacity-100" />
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}
            </>
        );
    };

    const getPrimaryButtonStyle = (isMobile = false) => {
        const useLightSurface = isMobile ? variant === 'header5' : isGradientHeader;
        if (useLightSurface) {
            return {
                backgroundColor: '#ffffff',
                color: colors.primary,
                boxShadow: `0 4px 14px -4px ${hexToRgba(colors.primary, 0.35)}`
            };
        }

        switch (buttonStyle) {
            case 'outline':
                return {
                    backgroundColor: 'transparent',
                    color: colors.primary,
                    borderColor: colors.primary,
                    borderWidth: '1px',
                    borderStyle: 'solid' as const,
                };
            case 'glass':
                return {
                    backgroundColor: hexToRgba(colors.primary, 0.14),
                    color: colors.primary,
                    borderColor: hexToRgba(colors.primary, 0.3),
                    borderWidth: '1px',
                    borderStyle: 'solid' as const,
                };
            case 'solid':
                return {
                    backgroundColor: colors.primary,
                    color: '#ffffff',
                    boxShadow: `0 4px 14px -4px ${hexToRgba(colors.primary, 0.35)}`
                };
            case 'gradient':
            default:
                return {
                    backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary || colors.primary})`,
                    color: '#ffffff',
                    boxShadow: `0 4px 14px -4px ${hexToRgba(colors.primary, 0.35)}`
                };
        }
    };

    const renderCTAButtons = (isMobile = false) => {
        const enableRegistration = settings?.enable_registration !== false;
        const useGradientBtn = isMobile ? variant === 'header5' : isGradientHeader;
        const primaryBtnStyle = getPrimaryButtonStyle(isMobile);
        const btnRadius = variant === 'floating' ? 'rounded-full' : 'rounded-xl';

        if (isAuthenticated) {
            return (
                <button
                    onClick={() => router.visit(route('dashboard'))}
                    className={`inline-flex items-center justify-center gap-1.5 ${btnRadius} font-semibold transition-all duration-200 hover:-translate-y-0.5 shrink-0 ${
                        isMobile ? 'px-4 py-2.5 text-sm w-full' :
                        variant === 'header3' ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                    }`}
                    style={primaryBtnStyle}
                >
                    <span>{t('Dashboard')}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
            );
        }

        if (enableRegistration) {
            return (
                <div className={`flex shrink-0 ${isMobile ? 'flex-col space-y-2' : 'items-center space-x-2.5 rtl:space-x-reverse'}`}>
                    {showLogin && (
                        <button
                            onClick={() => router.visit(route('login'))}
                            className={`border ${btnRadius} font-semibold transition-all duration-200 whitespace-nowrap ${
                                isMobile ? 'px-4 py-2.5 text-sm w-full' :
                                variant === 'header3' ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                            } ${useGradientBtn ? 'border-white/40 text-white hover:bg-white/15' : ''}`}
                            style={!useGradientBtn ? { borderColor: hexToRgba(colors.primary, 0.45), color: colors.primary } : undefined}
                            onMouseEnter={(e) => {
                                if (!useGradientBtn) {
                                    e.currentTarget.style.backgroundColor = hexToRgba(colors.primary, 0.08);
                                    e.currentTarget.style.borderColor = colors.primary;
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!useGradientBtn) {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                    e.currentTarget.style.borderColor = hexToRgba(colors.primary, 0.45);
                                }
                            }}
                        >
                            {loginText}
                        </button>
                    )}
                    <button
                        onClick={() => router.visit(route('register'))}
                        className={`inline-flex items-center justify-center gap-1.5 ${btnRadius} font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
                            isMobile ? 'px-4 py-2.5 text-sm w-full' :
                            variant === 'header3' ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                        }`}
                        style={primaryBtnStyle}
                    >
                        <span>{ctaText}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </button>
                </div>
            );
        }

        if (!showLogin) return null;

        return (
            <button
                onClick={() => router.visit(route('login'))}
                className={`inline-flex items-center justify-center gap-1.5 ${btnRadius} font-semibold transition-all duration-200 hover:-translate-y-0.5 shrink-0 whitespace-nowrap ${
                    isMobile ? 'px-4 py-2.5 text-sm w-full' :
                    variant === 'header3' ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                }`}
                style={primaryBtnStyle}
            >
                <span>{loginText}</span>
            </button>
        );
    };

    const getNavStyle = (): React.CSSProperties => {
        if (variant === 'floating') {
            return {};
        }

        if (variant === 'header5') {
            if (isTransparent && !isScrolled) {
                return { backgroundColor: 'transparent', borderColor: 'transparent' };
            }
            if (hasBlur) {
                return {
                    background: `linear-gradient(135deg, ${hexToRgba(colors.primary, 0.85)}, ${hexToRgba(colors.secondary || colors.primary, 0.85)}, ${hexToRgba(colors.accent || colors.primary, 0.85)})`,
                    WebkitBackdropFilter: 'blur(12px)',
                    backdropFilter: 'blur(12px)',
                };
            }
            return {
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary || colors.primary}, ${colors.accent || colors.primary})`
            };
        }

        if (variant === 'header4') {
            if (hasBlur) {
                return {
                    backgroundColor: isScrolled
                        ? (isDark ? 'rgba(11, 15, 23, 0.45)' : 'rgba(255, 255, 255, 0.45)')
                        : 'transparent',
                    WebkitBackdropFilter: 'blur(12px)',
                    backdropFilter: 'blur(12px)',
                };
            }
            return { backgroundColor: 'transparent' };
        }

        if (isTransparent && !isScrolled) {
            return { backgroundColor: 'transparent' };
        }

        return hasBlur
            ? {
                  backgroundColor: isDark ? 'rgba(11, 15, 23, 0.85)' : 'rgba(255, 255, 255, 0.85)',
                  WebkitBackdropFilter: 'blur(12px)',
                  backdropFilter: 'blur(12px)',
              }
            : {
                  backgroundColor: isDark ? '#0b0f17' : '#ffffff',
              };
    };

    const getNavContainerClasses = () => {
        if (variant === 'floating') {
            return '';
        }

        const blurClass = hasBlur ? 'backdrop-blur-md' : '';

        if (isTransparent) {
            if (!isScrolled) {
                return 'bg-transparent border-b-0 shadow-none';
            }
            return `border-b ${isDark ? 'border-gray-800/80' : 'border-gray-200/80'} ${blurClass} shadow-sm`;
        }

        const borderClass = isScrolled
            ? (isDark ? 'border-b border-gray-800/80 shadow-sm' : 'border-b border-gray-200/80 shadow-sm')
            : (hasBlur ? (isDark ? 'border-b border-gray-800/40' : 'border-b border-gray-200/40') : '');

        return `${borderClass} ${blurClass}`;
    };

    const getMobileMenuStyle = (): React.CSSProperties => {
        if (variant === 'header5') {
            if (hasBlur) {
                return {
                    background: `linear-gradient(135deg, ${hexToRgba(colors.primary, 0.92)}, ${hexToRgba(colors.secondary || colors.primary, 0.92)})`,
                    WebkitBackdropFilter: 'blur(20px)',
                    backdropFilter: 'blur(20px)',
                };
            }
            return {
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary || colors.primary})`,
            };
        }

        return hasBlur
            ? {
                  backgroundColor: isDark ? 'rgba(17, 24, 39, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                  WebkitBackdropFilter: 'blur(20px)',
                  backdropFilter: 'blur(20px)',
              }
            : {
                  backgroundColor: isDark ? '#111827' : '#ffffff',
              };
    };

    const getFloatingIslandClasses = () => {
        const blurClass = hasBlur ? 'backdrop-blur-xl' : '';

        if (isTransparent && !isScrolled) {
            return `${config.container} bg-transparent border border-transparent shadow-none`;
        }

        const borderClass = isDark ? 'border border-gray-800/90' : 'border border-gray-200/90';
        const shadowClass = isScrolled ? 'shadow-xl shadow-black/5' : 'shadow-lg shadow-black/5';

        return `${config.container} ${borderClass} ${blurClass} ${shadowClass}`;
    };

    const getFloatingIslandStyle = (): React.CSSProperties => {
        if (isTransparent && !isScrolled) {
            return {};
        }

        if (hasBlur) {
            return {
                backgroundColor: isDark ? 'rgba(17, 24, 39, 0.88)' : 'rgba(255, 255, 255, 0.90)',
                WebkitBackdropFilter: 'blur(20px)',
                backdropFilter: 'blur(20px)',
            };
        }

        return {
            backgroundColor: isDark ? '#111827' : '#ffffff',
        };
    };

    const positionClass = isSticky && !isInsidePreview ? 'fixed top-0 left-0 right-0 z-50' : 'relative z-50';
    const stickyStyle: React.CSSProperties = isSticky
        ? isInsidePreview
            ? {
                  position: 'relative',
                  zIndex: 50,
                  transform: 'translate3d(0, var(--preview-sticky-top, 0px), 0)',
                  transition: 'none',
                  willChange: 'transform',
              }
            : {
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  zIndex: 50,
              }
        : {};

    return (
        <>
        {isSticky && !isInsidePreview && !isTransparent && variant !== 'header4' && (
            <div aria-hidden="true" className={variant === 'header2' ? 'h-28 sm:h-32' : variant === 'header3' ? 'h-14' : 'h-16 sm:h-20'} />
        )}
        <nav
            ref={navRef}
            className={`${positionClass} ${config.nav} ${isGradientHeader ? 'shadow-lg' : ''} ${getNavContainerClasses()}`}
            style={{ ...getNavStyle(), ...stickyStyle }}
        >
            {/* Offscreen measurement container to dynamically detect wrap requirements for the "More" dropdown */}
            <div
                ref={measureContainerRef}
                className="fixed top-0 left-0 -z-50 invisible pointer-events-none opacity-0 select-none overflow-hidden max-h-0 flex items-center gap-1 xl:gap-2"
                aria-hidden="true"
                style={{ width: 'max-content' }}
            >
                {allNavLinks.map((item, index) => (
                    <span
                        key={`measure-${item.text}-${index}`}
                        data-nav-name={item.text}
                        className="inline-flex items-center justify-center whitespace-nowrap px-3.5 py-2 text-sm font-medium shrink-0"
                    >
                        {item.text}
                    </span>
                ))}
                <span
                    data-nav-more="true"
                    className="inline-flex items-center justify-center gap-1 whitespace-nowrap px-3.5 py-2 text-sm font-medium shrink-0"
                >
                    <span>{t('More')}</span>
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                </span>
            </div>

            <div
                className={variant === 'floating' ? getFloatingIslandClasses() : config.container}
                style={variant === 'floating' ? getFloatingIslandStyle() : undefined}
            >
                <div ref={headerRowRef} className={config.wrapper}>
                    <Link
                        ref={logoRef}
                        href={route('landing.page')}
                        className={`${config.logo} ${isGradientHeader ? 'text-white drop-shadow-md' : ''}`}
                        style={isGradientHeader ? undefined : { color: colors.primary }}
                    >
                        {logoUrl ? (
                            <img src={logoUrl} alt={companyName} className="h-8 sm:h-9 w-auto object-contain" />
                        ) : (
                            companyName
                        )}
                    </Link>

                    <div className={isMobilePreview ? 'hidden' : config.desktop}>
                        <div className="flex items-center space-x-1 rtl:space-x-reverse xl:space-x-2 xl:rtl:space-x-reverse max-w-full whitespace-nowrap shrink min-w-0 py-1">
                            {renderNavItems()}
                        </div>
                        <div ref={actionsRef} className="shrink-0">
                            {renderCTAButtons()}
                        </div>
                    </div>

                    <button
                        className={`${isMobilePreview ? config.mobile.replace('lg:hidden', 'inline-flex items-center justify-center') : config.mobile} ${variant === 'header5' ? (isGradientHeader ? 'text-white hover:bg-white/10' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100/80 dark:hover:bg-zinc-800/80') : ''}`}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={t('Toggle navigation')}
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className={`${isMobilePreview ? config.mobileMenu.replace('lg:hidden', 'block') : config.mobileMenu} ${hasBlur ? 'backdrop-blur-xl' : ''}`} style={getMobileMenuStyle()}>
                    <div className="px-4 py-2 space-y-1 max-h-[350px] overflow-y-auto">
                        {renderNavItems(true)}
                    </div>
                    <div className="px-4 py-2 space-y-1 border-t border-gray-200/60 dark:border-zinc-800/60">
                        {renderCTAButtons(true)}
                    </div>
                </div>
            )}
        </nav>
        </>
    );
}
