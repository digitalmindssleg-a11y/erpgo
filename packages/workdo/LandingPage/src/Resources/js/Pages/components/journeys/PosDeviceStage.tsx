import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    Apple,
    ArrowRight,
    BookOpen,
    CheckCircle2,
    CircleDot,
    CreditCard,
    Download,
    Dumbbell,
    Headphones,
    Landmark,
    Laptop,
    PackageCheck,
    Pause,
    Play,
    Printer,
    Receipt,
    RotateCcw,
    ScanBarcode,
    Search,
    ShoppingBag,
    ShoppingCart,
    Sparkles,
    User,
    Warehouse,
    X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { hexToRgba } from '../utils';

interface PosDeviceStageProps {
    primaryColor: string;
    secondaryColor: string;
    isSolid: boolean;
    isDark: boolean;
    isSectionActive: boolean;
}

type PosFlowPhase =
    | 'add_apple'
    | 'add_football'
    | 'apply_discount'
    | 'click_checkout'
    | 'process_payment'
    | 'sale_completed';

const PHASE_ORDER: PosFlowPhase[] = [
    'add_apple',
    'add_football',
    'apply_discount',
    'click_checkout',
    'process_payment',
    'sale_completed',
];

function getLocalOffset(el: HTMLElement | null, container: HTMLElement | null): { x: number; y: number } | null {
    if (!el || !container) return null;
    let x = el.offsetWidth * 0.5;
    let y = el.offsetHeight * 0.5;
    let current: HTMLElement | null = el;
    while (current && current !== container) {
        x += current.offsetLeft;
        y += current.offsetTop;
        current = current.offsetParent as HTMLElement | null;
    }
    if (current !== container) {
        const cRect = container.getBoundingClientRect();
        const eRect = el.getBoundingClientRect();
        if (cRect.width === 0 || cRect.height === 0) return null;
        return {
            x: ((eRect.left - cRect.left + eRect.width * 0.5) * container.offsetWidth) / cRect.width,
            y: ((eRect.top - cRect.top + eRect.height * 0.5) * container.offsetHeight) / cRect.height,
        };
    }
    return { x, y };
}

export default function PosDeviceStage({
    primaryColor,
    secondaryColor,
    isSolid,
    isDark,
    isSectionActive,
}: PosDeviceStageProps) {
    const { t } = useTranslation();
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [isClicking, setIsClicking] = useState(false);
    const [typedDiscount, setTypedDiscount] = useState('');
    const [showEffects, setShowEffects] = useState(false);
    const [effectStep, setEffectStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number } | null>(null);
    const [isMobileViewport, setIsMobileViewport] = useState(false);
    const prevSectionActiveRef = useRef(isSectionActive);
    const hasCompletedRef = useRef(false);

    const effectsPanelRef = useRef<HTMLDivElement | null>(null);

    const screenScrollRef = useRef<HTMLDivElement | null>(null);
    const scrollContentRef = useRef<HTMLDivElement | null>(null);
    const productsPanelRef = useRef<HTMLDivElement | null>(null);
    const appleBtnRef = useRef<HTMLSpanElement | null>(null);
    const footballBtnRef = useRef<HTMLSpanElement | null>(null);
    const discountBoxRef = useRef<HTMLDivElement | null>(null);
    const checkoutBtnRef = useRef<HTMLDivElement | null>(null);
    const completeSaleBtnRef = useRef<HTMLDivElement | null>(null);
    const printBtnRef = useRef<HTMLDivElement | null>(null);

    const phase = PHASE_ORDER[phaseIndex];

    useEffect(() => {
        const wasActive = prevSectionActiveRef.current;
        prevSectionActiveRef.current = isSectionActive;

        if (!wasActive && isSectionActive && hasCompletedRef.current) {
            hasCompletedRef.current = false;
            setPhaseIndex(0);
            setIsClicking(false);
            setTypedDiscount('');
            setShowEffects(false);
            setEffectStep(0);
            setIsPlaying(true);
        }
    }, [isSectionActive]);

    useEffect(() => {
        const checkMobile = () => {
            if (typeof window !== 'undefined') {
                const previewMobile = Boolean(
                    screenScrollRef.current?.closest('[data-preview-device="mobile"]')
                );
                setIsMobileViewport(previewMobile || window.innerWidth < 640);
            }
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // On mobile: scroll down to products once when starting add_apple, then scroll to top for cart/discount/checkout
    useEffect(() => {
        if (!isMobileViewport) return;
        const scroller = screenScrollRef.current;
        if (!scroller) return;

        if (phase === 'add_apple') {
            const targetTop = productsPanelRef.current ? productsPanelRef.current.offsetTop : 0;
            scroller.scrollTo({ top: targetTop, behavior: 'smooth' });
        } else if (phase !== 'add_football') {
            scroller.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [phase, isMobileViewport]);

    const updateCursorPosition = useCallback(() => {
        const isModalPhase = phase === 'process_payment' || phase === 'sale_completed';
        const containerEl = isModalPhase ? screenScrollRef.current : scrollContentRef.current;
        if (!containerEl) return;

        let targetEl: HTMLElement | null = null;
        if (phase === 'add_apple') targetEl = appleBtnRef.current;
        else if (phase === 'add_football') targetEl = footballBtnRef.current;
        else if (phase === 'apply_discount') targetEl = discountBoxRef.current;
        else if (phase === 'click_checkout') targetEl = checkoutBtnRef.current;
        else if (phase === 'process_payment') targetEl = completeSaleBtnRef.current;
        else if (phase === 'sale_completed') targetEl = printBtnRef.current;

        const coords = getLocalOffset(targetEl, containerEl);
        if (coords) {
            setCursorCoords(coords);
        }
    }, [phase, isMobileViewport]);

    useEffect(() => {
        const raf = requestAnimationFrame(updateCursorPosition);
        const timer = setTimeout(updateCursorPosition, 120);
        const transitionTimer = setTimeout(updateCursorPosition, 740);
        window.addEventListener('resize', updateCursorPosition);
        return () => {
            cancelAnimationFrame(raf);
            clearTimeout(timer);
            clearTimeout(transitionTimer);
            window.removeEventListener('resize', updateCursorPosition);
        };
    }, [updateCursorPosition, showEffects]);

    useEffect(() => {
        if (!isSectionActive || !isPlaying) return;

        setIsClicking(false);
        if (phase === 'add_apple' || phase === 'add_football') {
            setTypedDiscount('');
        }

        const clickTimer = setTimeout(() => setIsClicking(true), 1000);

        let type1Timer: ReturnType<typeof setTimeout> | undefined;
        let type2Timer: ReturnType<typeof setTimeout> | undefined;
        if (phase === 'apply_discount') {
            type1Timer = setTimeout(() => setTypedDiscount('1'), 1450);
            type2Timer = setTimeout(() => setTypedDiscount('10'), 1800);
        } else if (
            phase === 'click_checkout' ||
            phase === 'process_payment' ||
            phase === 'sale_completed'
        ) {
            setTypedDiscount('10');
        }

        const nextTimer = setTimeout(() => {
            if (phaseIndex >= PHASE_ORDER.length - 1) {
                hasCompletedRef.current = true;
                setEffectStep(0);
                setShowEffects(true);
                setIsPlaying(false);
            } else {
                setPhaseIndex((prev) => prev + 1);
            }
        }, 2600);

        return () => {
            clearTimeout(clickTimer);
            clearTimeout(nextTimer);
            if (type1Timer) clearTimeout(type1Timer);
            if (type2Timer) clearTimeout(type2Timer);
        };
    }, [phase, phaseIndex, isSectionActive, isPlaying]);

    // Reveal post-order timeline steps one by one with progress
    useEffect(() => {
        if (!showEffects) {
            setEffectStep(0);
            return;
        }
        if (effectStep >= 3) return;
        const timer = setTimeout(() => {
            setEffectStep((prev) => Math.min(3, prev + 1));
        }, 850);
        return () => clearTimeout(timer);
    }, [showEffects, effectStep]);

    // Auto-scroll smoothly to the post-order sync steps on both desktop and mobile after Print completes
    useEffect(() => {
        if (!showEffects) return;
        if (effectsPanelRef.current?.closest('[data-landing-preview="true"]')) return;
        const timer = setTimeout(() => {
            effectsPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 220);
        return () => clearTimeout(timer);
    }, [showEffects]);

    const hasApple =
        (phase === 'add_apple' && isClicking) ||
        phase === 'add_football' ||
        phase === 'apply_discount' ||
        phase === 'click_checkout' ||
        phase === 'process_payment' ||
        phase === 'sale_completed';

    const hasFootball =
        (phase === 'add_football' && isClicking) ||
        phase === 'apply_discount' ||
        phase === 'click_checkout' ||
        phase === 'process_payment' ||
        phase === 'sale_completed';

    const cartCount = (hasApple ? 1 : 0) + (hasFootball ? 1 : 0);
    const hasDiscount = typedDiscount === '10';

    const subtotal = hasFootball ? '$43.98' : hasApple ? '$3.99' : '$0.00';
    const taxTotal = hasFootball ? '$8.40' : hasApple ? '$1.20' : '$0.00';
    const grandTotal = hasDiscount ? '$42.38' : hasFootball ? '$52.38' : hasApple ? '$5.19' : '$0.00';

    const products = [
        {
            name: t('Football'),
            sku: 'SPORT-PROD-015',
            price: '$39.99',
            stock: '70 Piece',
            low: false,
            inCart: hasFootball,
            icon: CircleDot,
            iconTint: '#f97316',
        },
        {
            name: t('Laptop'),
            sku: 'ELEC-PROD-001',
            price: '$899.99',
            stock: '5 Piece',
            low: true,
            inCart: false,
            icon: Laptop,
            iconTint: '#6366f1',
        },
        {
            name: t('Yoga Mat'),
            sku: 'SPORT-PART-017',
            price: '$150.00',
            stock: '84 Piece',
            low: false,
            inCart: false,
            icon: Dumbbell,
            iconTint: '#10b981',
        },
        {
            name: t('Apple'),
            sku: 'FRUIT-PROD-022',
            price: '$3.99',
            stock: '99 Piece',
            low: false,
            inCart: hasApple,
            icon: Apple,
            iconTint: '#ef4444',
        },
        {
            name: t('Face Cream'),
            sku: 'BEAUTY-PROD-019',
            price: '$35.99',
            stock: '5 Piece',
            low: true,
            inCart: false,
            icon: Sparkles,
            iconTint: '#ec4899',
        },
        {
            name: t('Headphones'),
            sku: 'ELEC-PROD-009',
            price: '$129.00',
            stock: '24 Piece',
            low: false,
            inCart: false,
            icon: Headphones,
            iconTint: '#0ea5e9',
        },
    ];

    const categories = [t('All'), t('Sports & Fitness'), t('Electronics'), t('Fruits & Vegetables')];
    const isModalPhase = phase === 'process_payment' || phase === 'sale_completed';

    const renderCursorEl = () =>
        cursorCoords ? (
            <div
                aria-hidden="true"
                className="pointer-events-none absolute z-40 transition-all duration-700 ease-in-out"
                style={{
                    top: `${cursorCoords.y}px`,
                    left: `${cursorCoords.x}px`,
                    transform: `translate(-4px, -4px) scale(${isClicking ? 0.85 : 1})`,
                }}
            >
                {isClicking && (
                    <span
                        key={`ripple-${phase}`}
                        className="absolute -top-2 -left-2 h-7 w-7 rounded-full border-2"
                        style={{
                            borderColor: primaryColor,
                            animation: 'pos-click-ripple 0.75s ease-out forwards',
                        }}
                    />
                )}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]">
                    <path
                        d="M5 3L19 11.5L12.5 13.5L9.5 20L5 3Z"
                        fill="#ffffff"
                        stroke="#0f172a"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
        ) : null;

    const productsSection = (
        <div
            ref={productsPanelRef}
            className={isMobileViewport ? 'p-2.5 space-y-2' : 'col-span-7 lg:col-span-8 p-5 sm:p-6 space-y-4'}
        >
            <div className="flex items-center gap-2">
                <span
                    className="w-6 h-6 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }}
                >
                    <ShoppingCart className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs sm:text-sm font-bold text-foreground">{t('Point of Sale')}</span>
            </div>

            {/* Search / Warehouse / SKU */}
            <div className={isMobileViewport ? 'space-y-1' : 'grid grid-cols-1 md:grid-cols-3 gap-2'}>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/70 text-[10px] text-muted-foreground">
                    <Search className="w-3 h-3 shrink-0" />
                    <span className="truncate">{t('Search products...')}</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/70 text-[10px] text-foreground">
                    <Warehouse className="w-3 h-3 shrink-0 text-muted-foreground" />
                    <span className="truncate">{t('Central Distribution')}</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/70 text-[10px] text-muted-foreground">
                    <ScanBarcode className="w-3 h-3 shrink-0" />
                    <span className="truncate">{t('Add To Cart by SKU')}</span>
                </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-hidden">
                {categories.slice(0, isMobileViewport ? 3 : 4).map((cat, idx) => (
                    <span
                        key={cat}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-semibold border whitespace-nowrap"
                        style={
                            idx === 0
                                ? {
                                    borderColor: primaryColor,
                                    backgroundColor: hexToRgba(primaryColor, 0.08),
                                    color: primaryColor,
                                }
                                : {
                                    borderColor: isDark ? '#27272a' : '#e5e7eb',
                                    color: isDark ? '#a1a1aa' : '#64748b',
                                }
                        }
                    >
                        {cat}
                    </span>
                ))}
            </div>

            {/* Product Cards with Icons */}
            <div className={`grid grid-cols-2 lg:grid-cols-3 ${isMobileViewport ? 'gap-2' : 'gap-3.5'}`}>
                {products.map((prod, idx) => {
                    const ProdIcon = prod.icon;
                    const isApple = prod.sku === 'FRUIT-PROD-022';
                    const isFootball = prod.sku === 'SPORT-PROD-015';
                    const isTargeted =
                        (phase === 'add_apple' && isApple) ||
                        (phase === 'add_football' && isFootball);
                    return (
                        <div
                            key={prod.sku}
                            className={`relative rounded-xl border transition-all ${isMobileViewport ? 'p-2' : 'p-4'} ${idx >= 4 ? 'hidden lg:block' : ''}`}
                            style={{
                                borderColor: isTargeted ? primaryColor : isDark ? '#27272a' : '#e5e7eb',
                                backgroundColor: isDark ? 'rgba(24,24,27,0.75)' : '#ffffff',
                            }}
                        >
                            {prod.low && (
                                <span className="absolute top-2 start-2 px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
                                    {t('Low')}
                                </span>
                            )}
                            <div className={`${isMobileViewport ? 'h-9' : 'h-16'} flex items-center justify-center`}>
                                <div
                                    className={`${isMobileViewport ? 'w-8 h-8' : 'w-12 h-12'} rounded-xl flex items-center justify-center`}
                                    style={{
                                        backgroundColor: hexToRgba(prod.iconTint, 0.12),
                                        color: prod.iconTint,
                                    }}
                                >
                                    <ProdIcon className={isMobileViewport ? 'w-4 h-4' : 'w-6 h-6'} />
                                </div>
                            </div>
                            <div className={`${isMobileViewport ? 'text-[11px]' : 'text-xs'} font-bold text-foreground truncate`}>{prod.name}</div>
                            <div className={`${isMobileViewport ? 'text-[8px]' : 'text-[10px]'} text-muted-foreground truncate`}>{prod.sku}</div>
                            <div className="flex items-center justify-between mt-2">
                                <div>
                                    <div className={`${isMobileViewport ? 'text-[11px]' : 'text-xs'} font-extrabold text-foreground`}>{prod.price}</div>
                                    <div className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 inline-block">
                                        {prod.stock}
                                    </div>
                                </div>
                                <span
                                    ref={isApple ? appleBtnRef : isFootball ? footballBtnRef : undefined}
                                    className={`relative ${isMobileViewport ? 'w-6 h-6' : 'w-7 h-7'} rounded-lg flex items-center justify-center text-white shadow-xs`}
                                    style={{ backgroundColor: primaryColor }}
                                >
                                    <ShoppingBag className={isMobileViewport ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
                                    {prod.inCart && (
                                        <span className="absolute -top-1 -end-1 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-bold flex items-center justify-center">
                                            1
                                        </span>
                                    )}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );

    const cartSection = (
        <div
            className={`${isMobileViewport ? 'p-3 h-[435px] overflow-hidden' : 'col-span-5 lg:col-span-4 p-4 sm:p-5'
                } flex flex-col justify-between gap-2.5 bg-gray-50/40 dark:bg-zinc-900/40`}
        >
            <div className="space-y-1.5">
                <div className="p-2 rounded-lg border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                    <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Landmark className="w-3 h-3" />
                        {t('Bank Account')} *
                    </div>
                    <div className="text-[11px] font-semibold text-foreground truncate">
                        {t('Business Checking Account (1234567890)')}
                    </div>
                </div>

                <div className="p-2 rounded-lg border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                    <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {t('Customer')}
                    </div>
                    <div className="text-[11px] font-semibold text-foreground truncate">
                        {t('Walk-in Customer')}
                    </div>
                </div>

                <div className="p-2 rounded-lg border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                    <div className="flex items-center justify-between text-[11px] font-bold text-foreground mb-1.5">
                        <span>{t('Cart')} ({cartCount})</span>
                        {cartCount > 0 && <span className="text-rose-500 text-[10px]">{t('Clear all')}</span>}
                    </div>

                    {cartCount === 0 ? (
                        <div className="py-4 text-center space-y-1">
                            <ShoppingCart className="w-5 h-5 mx-auto text-muted-foreground/50" />
                            <div className="text-[11px] font-semibold text-foreground">{t('Your cart is empty')}</div>
                            <div className="text-[9px] text-muted-foreground">{t('Add products to get started')}</div>
                        </div>
                    ) : (
                        <div className="space-y-1 text-[11px]">
                            {hasApple && (
                                <div className="flex items-center justify-between p-1.5 rounded border border-gray-100 dark:border-zinc-800">
                                    <span className="flex items-center gap-1.5">
                                        <Apple className="w-3.5 h-3.5 text-red-500" />
                                        {t('Apple')} (1)
                                    </span>
                                    <span className="font-bold text-foreground">$3.99</span>
                                </div>
                            )}
                            {hasFootball && (
                                <div className="flex items-center justify-between p-1.5 rounded border border-gray-100 dark:border-zinc-800">
                                    <span className="flex items-center gap-1.5">
                                        <CircleDot className="w-3.5 h-3.5 text-orange-500" />
                                        {t('Football')} (1)
                                    </span>
                                    <span className="font-bold text-foreground">$39.99</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-gray-200/70 dark:border-zinc-800 text-[11px]">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">{t('Discount')}</span>
                    <div
                        ref={discountBoxRef}
                        className="w-16 h-6 px-2 rounded border bg-white dark:bg-zinc-900 flex items-center justify-end font-semibold text-foreground"
                        style={{
                            borderColor: phase === 'apply_discount' ? primaryColor : isDark ? '#3f3f46' : '#d1d5db',
                            boxShadow:
                                phase === 'apply_discount' && isClicking
                                    ? `0 0 0 2px ${hexToRgba(primaryColor, 0.25)}`
                                    : undefined,
                        }}
                    >
                        <span>{typedDiscount}</span>
                        {phase === 'apply_discount' && isClicking && !hasDiscount && (
                            <span className="w-0.5 h-3.5 bg-foreground animate-pulse ms-0.5" />
                        )}
                    </div>
                </div>
                <div className="flex justify-between text-muted-foreground">
                    <span>{t('Subtotal')}</span>
                    <span>{subtotal}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                    <span>{t('Taxes')}</span>
                    <span>{taxTotal}</span>
                </div>
                <div className="flex justify-between text-xs font-extrabold text-foreground">
                    <span>{t('Grand Total')}</span>
                    <span style={{ color: primaryColor }}>{grandTotal}</span>
                </div>
                <div
                    ref={checkoutBtnRef}
                    className="w-full py-2 px-3 rounded-xl text-center text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-md"
                    style={{
                        background: isSolid
                            ? primaryColor
                            : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                    }}
                >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>{t('Checkout')} • {grandTotal}</span>
                </div>
            </div>
        </div>
    );

    const renderPosScreenInner = () => (
        <div
            ref={screenScrollRef}
            className={`relative ${isMobileViewport
                    ? 'rounded-[2.1rem] h-[515px] overflow-hidden touch-none select-none'
                    : 'rounded-xl border overflow-hidden'
                } ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-slate-300'}`}
        >
            {/* Mobile Dynamic Island Status Bar */}
            {isMobileViewport && (
                <div className="sticky top-0 z-30 flex items-center justify-between px-5 pt-2.5 pb-1.5 border-b border-gray-100 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-sm">
                    <span className="text-[10px] font-semibold text-foreground">{new Date().getHours()}:{new Date().getMinutes()}</span>
                    <div className="h-[16px] w-[72px] rounded-full bg-black flex items-center justify-end px-2">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: primaryColor }} />
                    </div>
                    <div className="w-4 h-2 rounded-[2px] border border-foreground/60 p-[1px]">
                        <div className="w-full h-full bg-foreground rounded-[1px]" />
                    </div>
                </div>
            )}

            {/* Scrollable POS Content */}
            <div ref={scrollContentRef} className="relative">
                {!isModalPhase && renderCursorEl()}

                {isMobileViewport ? (
                    /* On Mobile: Cart & Discount above Products (matches mobile POS screenshots) */
                    <div className="flex flex-col divide-y divide-gray-100 dark:divide-zinc-800">
                        {cartSection}
                        {productsSection}
                    </div>
                ) : (
                    /* On Desktop POS Machine: Products Left + Cart Right */
                    <div className="grid grid-cols-12 min-h-[500px] lg:min-h-[540px] divide-x rtl:divide-x-reverse divide-gray-100 dark:divide-zinc-800">
                        {productsSection}
                        {cartSection}
                    </div>
                )}
            </div>

            {/* Process Payment Modal */}
            {phase === 'process_payment' && (
                <div className="absolute inset-0 z-20 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-3">
                    {renderCursorEl()}
                    <div className="w-full max-w-md rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 p-4 shadow-2xl space-y-2.5 text-xs">
                        <div className="flex items-center justify-between pb-1.5 border-b border-gray-100 dark:border-zinc-800">
                            <span className="font-bold text-sm text-foreground">{t('Process Payment')}</span>
                            <X className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[10px] text-muted-foreground">
                            <div>
                                <div>{t('POS Number')}: <span className="font-semibold text-foreground">#POS00032</span></div>
                                <div>{t('Customer')}: <span className="font-semibold text-foreground">{t('Walk-in Customer')}</span></div>
                            </div>
                        </div>
                        <div className="rounded-xl border border-gray-100 dark:border-zinc-800 p-2.5 space-y-1 text-[10px]">
                            <div className="flex justify-between font-semibold">
                                <span>{t('Apple')} × 1</span>
                                <span>$5.19</span>
                            </div>
                            <div className="flex justify-between font-semibold">
                                <span>{t('Football')} × 1</span>
                                <span>$47.19</span>
                            </div>
                            <div className="pt-1 border-t border-gray-100 dark:border-zinc-800 flex justify-between text-muted-foreground">
                                <span>{t('Discount')}</span>
                                <span>-$10.00</span>
                            </div>
                            <div className="flex justify-between font-extrabold text-xs" style={{ color: primaryColor }}>
                                <span>{t('Total')}</span>
                                <span>$42.38</span>
                            </div>
                        </div>
                        <div className="flex justify-end gap-2">
                            <span className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-700 text-[11px] font-semibold">
                                {t('Cancel')}
                            </span>
                            <div
                                ref={completeSaleBtnRef}
                                className="px-3.5 py-1.5 rounded-lg text-[11px] font-bold text-white"
                                style={{ backgroundColor: primaryColor }}
                            >
                                {t('Complete Sale')}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Sale Completed Successfully! Modal */}
            {phase === 'sale_completed' && (
                <div className="absolute inset-0 z-20 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-3">
                    {renderCursorEl()}
                    <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 p-4 shadow-2xl space-y-2.5 text-center">
                        <div className="flex items-center justify-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{t('Sale Completed Successfully!')}</span>
                        </div>
                        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 p-2 text-[10px] text-emerald-700 dark:text-emerald-300">
                            <div>{t('Your transaction has been processed successfully.')}</div>
                            <div className="font-bold mt-0.5">{t('Receipt Number')}: #POS00032</div>
                        </div>
                        <div className="rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 p-2.5 text-[10px] font-mono text-start space-y-1">
                            <div className="flex justify-between"><span>{t('Apple')} (1)</span><span>$3.99</span></div>
                            <div className="flex justify-between"><span>{t('Football')} (1)</span><span>$39.99</span></div>
                            <div className="flex justify-between pt-1 border-t border-dashed font-bold" style={{ color: primaryColor }}>
                                <span>{t('Total')}</span><span>$42.38</span>
                            </div>
                        </div>
                        <div className={isMobileViewport ? 'flex flex-col gap-1.5' : 'flex items-center justify-center gap-2'}>
                            <span className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ backgroundColor: primaryColor }}>
                                <Download className="w-3 h-3" />
                                {t('Download PDF')}
                            </span>
                            <div
                                ref={printBtnRef}
                                className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-bold text-white bg-blue-600"
                            >
                                <Printer className="w-3 h-3" />
                                {t('Print')}
                            </div>
                            <span className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-700 text-[10px] font-semibold">
                                {t('Close')}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <div className="relative w-full max-w-7xl mx-auto pt-2 pb-6 flex flex-col items-center justify-center">
            <style>{`
                @keyframes pos-click-ripple {
                    0% { transform: scale(0.35); opacity: 0.95; }
                    100% { transform: scale(2.3); opacity: 0; }
                }
            `}</style>

            {/* Shared control buttons for device bottom bezel */}

            {(() => {
                const postOrderEffects = [
                    {
                        icon: Receipt,
                        module: 'POS',
                        title: t('POS Order & Payment Recorded'),
                        desc: t('Saved #POS00032 line items & payment ($42.38 after -$10.00 discount).'),
                        badge: '#POS00032',
                    },
                    {
                        icon: PackageCheck,
                        module: 'Product Service',
                        title: t('Warehouse Stock Deducted'),
                        desc: t('Central Distribution stock updated: Apple (-1) & Football (-1).'),
                        badge: '-2 Units',
                    },
                    {
                        icon: Landmark,
                        module: 'Account',
                        title: t('Bank Account Credited'),
                        desc: t('Business Checking Account received +$42.38.'),
                        badge: '+$42.38',
                    },
                    {
                        icon: BookOpen,
                        module: 'Double Entry',
                        title: t('POS Revenue & COGS Journals'),
                        desc: t('Auto-posted balanced Sales Revenue, Tax & COGS journal entries.'),
                        badge: t('Balanced'),
                    },
                ];

                const renderTimelinePanel = () => (
                    <div ref={effectsPanelRef} className="w-full space-y-5 pt-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
                        <div className="text-center space-y-1.5">
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                <div className="flex justify-center">
                                    <div
                                        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold border backdrop-blur-sm"
                                        style={{
                                            backgroundColor: hexToRgba(primaryColor, 0.12),
                                            borderColor: hexToRgba(primaryColor, 0.25),
                                            color: primaryColor,
                                        }}
                                    >
                                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                                        <span>{t('Automated Post-Order Sync')}</span>
                                    </div>
                                </div>
                                <span
                                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold border backdrop-blur-sm"
                                    style={{
                                        backgroundColor: hexToRgba(primaryColor, 0.12),
                                        borderColor: hexToRgba(primaryColor, 0.25),
                                        color: primaryColor,
                                    }}
                                >
                                    {effectStep + 1} / {postOrderEffects.length}
                                </span>
                            </div>
                        </div>

                        {isMobileViewport ? (
                            /* Mobile: Vertical Timeline with Progress Track */
                            <div className="relative ps-9 space-y-3.5 max-w-md mx-auto">
                                <div className="absolute start-[15px] top-7 bottom-24 w-0.5 rounded-full bg-gray-200 dark:bg-zinc-800 overflow-hidden">
                                    <div
                                        className="w-full rounded-full transition-all duration-700 ease-out"
                                        style={{
                                            height: `${(effectStep / (postOrderEffects.length - 1)) * 100}%`,
                                            background: isSolid
                                                ? primaryColor
                                                : `linear-gradient(180deg, ${primaryColor}, ${secondaryColor})`,
                                        }}
                                    />
                                </div>

                                {postOrderEffects.map((effect, idx) => {
                                    const EffectIcon = effect.icon;
                                    const isReached = idx <= effectStep;
                                    const isCurrent = idx === effectStep;
                                    const isCompleted = idx < effectStep || effectStep === postOrderEffects.length - 1;

                                    return (
                                        <div
                                            key={idx}
                                            className={`relative transition-all duration-500 ${isReached ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-2'
                                                }`}
                                        >
                                            <div
                                                className="absolute -start-9 top-3.5 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-500 z-10"
                                                style={
                                                    isReached
                                                        ? {
                                                            backgroundColor: primaryColor,
                                                            borderColor: primaryColor,
                                                            color: '#ffffff',
                                                            boxShadow: isCurrent
                                                                ? `0 0 0 4px ${hexToRgba(primaryColor, 0.22)}`
                                                                : undefined,
                                                        }
                                                        : {
                                                            backgroundColor: isDark ? '#18181b' : '#ffffff',
                                                            borderColor: isDark ? '#3f3f46' : '#d1d5db',
                                                            color: isDark ? '#71717a' : '#9ca3af',
                                                        }
                                                }
                                            >
                                                <EffectIcon className="w-4 h-4" />
                                            </div>

                                            <div
                                                className="p-3.5 rounded-2xl border bg-white/95 dark:bg-zinc-900/90 shadow-sm transition-all duration-500"
                                                style={{
                                                    borderColor: isCurrent
                                                        ? primaryColor
                                                        : hexToRgba(primaryColor, isReached ? 0.28 : 0.12),
                                                }}
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="text-[10px] font-bold flex items-center gap-1" style={{ color: primaryColor }}>
                                                        <span>{effect.module}</span>
                                                        <ArrowRight className="w-2.5 h-2.5 rtl:rotate-180" />
                                                    </span>
                                                    <span
                                                        className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                                                        style={{ backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }}
                                                    >
                                                        {effect.badge}
                                                    </span>
                                                </div>
                                                <div className="text-xs font-bold text-foreground mt-0.5">{effect.title}</div>
                                                <div className="text-[11px] text-muted-foreground leading-relaxed">{effect.desc}</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            /* Desktop: Horizontal 4-Step Connected Timeline Below Stationary POS Machine */
                            <div className="relative pt-2">
                                {/* Horizontal Progress Track */}
                                <div className="hidden md:flex justify-start absolute top-[22px] left-[12.5%] right-[12.5%] h-1 rounded-full bg-gray-200 dark:bg-zinc-800 overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-700 ease-out"
                                        style={{
                                            width: `${(effectStep / (postOrderEffects.length - 1)) * 100}%`,
                                            background: isSolid
                                                ? primaryColor
                                                : `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                                        }}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                                    {postOrderEffects.map((effect, idx) => {
                                        const EffectIcon = effect.icon;
                                        const isReached = idx <= effectStep;
                                        const isCurrent = idx === effectStep;
                                        const isCompleted = idx < effectStep || effectStep === postOrderEffects.length - 1;

                                        return (
                                            <div
                                                key={idx}
                                                className={`relative flex flex-col items-center text-center transition-all duration-500 ${isReached ? 'opacity-100 translate-y-0' : 'opacity-35 translate-y-2'
                                                    }`}
                                            >
                                                {/* Timeline Node */}
                                                <div
                                                    className="relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center mb-3 transition-all duration-500"
                                                    style={
                                                        isReached
                                                            ? {
                                                                backgroundColor: primaryColor,
                                                                borderColor: primaryColor,
                                                                color: '#ffffff',
                                                                boxShadow: isCurrent
                                                                    ? `0 0 0 5px ${hexToRgba(primaryColor, 0.22)}`
                                                                    : `0 6px 14px -4px ${hexToRgba(primaryColor, 0.4)}`,
                                                            }
                                                            : {
                                                                backgroundColor: isDark ? '#18181b' : '#ffffff',
                                                                borderColor: isDark ? '#3f3f46' : '#d1d5db',
                                                                color: isDark ? '#71717a' : '#9ca3af',
                                                            }
                                                    }
                                                >
                                                    <EffectIcon className="w-4 h-4" />
                                                </div>

                                                {/* Card */}
                                                <div
                                                    className="w-full flex-1 p-4 rounded-2xl border bg-white/95 dark:bg-zinc-900/90 shadow-sm text-start transition-all duration-500"
                                                    style={{
                                                        borderColor: isCurrent
                                                            ? primaryColor
                                                            : hexToRgba(primaryColor, isReached ? 0.28 : 0.14),
                                                        boxShadow: isCurrent
                                                            ? `0 12px 28px -12px ${hexToRgba(primaryColor, 0.28)}`
                                                            : undefined,
                                                    }}
                                                >
                                                    <div className="flex items-center justify-between gap-2 mb-1.5">
                                                        <span className="text-[11px] font-bold" style={{ color: primaryColor }}>
                                                            {effect.module}
                                                        </span>
                                                        <span
                                                            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                                                            style={{ backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }}
                                                        >
                                                            {effect.badge}
                                                        </span>
                                                    </div>
                                                    <div className="text-xs sm:text-sm font-bold text-foreground mb-1">
                                                        {effect.title}
                                                    </div>
                                                    <div className="text-[11px] text-muted-foreground leading-relaxed">
                                                        {effect.desc}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                );

                const handleTogglePlay = () => {
                    if (!isPlaying && phaseIndex >= PHASE_ORDER.length - 1) {
                        hasCompletedRef.current = false;
                        setPhaseIndex(0);
                        setIsClicking(false);
                        setTypedDiscount('');
                        setShowEffects(false);
                        setEffectStep(0);
                        setIsPlaying(true);
                        return;
                    }
                    setIsPlaying((p) => !p);
                };

                const handleReplay = () => {
                    hasCompletedRef.current = false;
                    setPhaseIndex(0);
                    setIsClicking(false);
                    setTypedDiscount('');
                    setShowEffects(false);
                    setEffectStep(0);
                    setIsPlaying(true);
                };

                return isMobileViewport ? (
                    /* Mobile Phone Frame Preview + Timeline Below on Completion */
                    <div className="w-full flex flex-col items-center gap-6">
                        <div className="flex items-center justify-center gap-2 pt-2.5 pb-1">
                            <button
                                type="button"
                                onClick={handleTogglePlay}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${isDark
                                        ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                                <span>{isPlaying ? t('Pause') : t('Play')}</span>
                            </button>
                            <button
                                type="button"
                                onClick={handleReplay}
                                aria-label={t('Replay')}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${isDark
                                        ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                <RotateCcw className="w-3 h-3" />
                                <span>{t('Replay')}</span>
                            </button>
                        </div>
                        <div className="relative mx-auto w-full max-w-[320px] rounded-[2.6rem] p-[9px] border-[3px] bg-zinc-900 border-zinc-700 shadow-2xl">
                            {renderPosScreenInner()}

                            {/* Below-frame Play/Pause & Replay Controls */}

                        </div>

                        {showEffects && renderTimelinePanel()}
                    </div>
                ) : (
                    /* Desktop Layout: Stationary Centered POS Machine + Horizontal Timeline Below on Completion */
                    <div className="w-full flex flex-col items-center gap-8">
                            <div className='flex gap-2 w-full justify-end'>
                                <button
                                    type="button"
                                    onClick={handleTogglePlay}
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${isDark
                                            ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                                            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                                    <span>{isPlaying ? t('Pause') : t('Play')}</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReplay}
                                    aria-label={t('Replay')}
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${isDark
                                            ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                                            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        <div className="relative w-full flex flex-col items-center">
                            {/* Tilted 3D Back-Casing Rim (adds angled top/side depth without rotating the screen) */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-2.5 inset-x-4 h-12 rounded-t-[2rem] border-t-2 border-slate-400/35"
                                style={{
                                    transform: 'perspective(900px) rotateX(28deg)',
                                    transformOrigin: 'center bottom',
                                    background: 'linear-gradient(180deg, #334155 0%, #0f172a 100%)',
                                }}
                            />
                            {/* Cross-tilted Diagonal Cast Shadow Behind & Below the Device */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-4 inset-x-6 h-20 rounded-full blur-2xl"
                                style={{
                                    transform: 'perspective(700px) rotateX(22deg) skewX(-10deg)',
                                    background: isDark
                                        ? 'radial-gradient(ellipse at 54% 45%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 55%, transparent 82%)'
                                        : 'radial-gradient(ellipse at 54% 45%, rgba(15,23,42,0.42) 0%, rgba(15,23,42,0.18) 55%, transparent 82%)',
                                }}
                            />
                            <div
                                className="relative z-10 w-full rounded-[1.75rem] p-4 sm:p-5 border-[5px] border-slate-700/90 transition-all duration-700"
                                style={{
                                    background: 'linear-gradient(168deg, #334155 0%, #1e293b 20%, #0f172a 68%, #020617 100%)',
                                    boxShadow: isDark
                                        ? '20px 42px 75px -12px rgba(0,0,0,0.95), -10px 22px 45px -12px rgba(0,0,0,0.75), 0 8px 0 0 #090d16, 4px 12px 0 0 #020617, inset 0 2px 0 rgba(255,255,255,0.24), inset -1px -2px 0 rgba(0,0,0,0.55)'
                                        : '20px 42px 75px -12px rgba(15,23,42,0.46), -10px 22px 45px -12px rgba(15,23,42,0.24), 0 8px 0 0 #1e293b, 4px 12px 0 0 #0f172a, inset 0 2px 0 rgba(255,255,255,0.28), inset -1px -2px 0 rgba(0,0,0,0.35)',
                                }}
                            >
                                {renderPosScreenInner()}

                                {/* Thick Bottom Bezel with Controls Left, Dead-Center POS Badge, Phase Dots Right */}
                                <div className="grid grid-cols-3 items-center px-4 pt-3">
                                    <div className="flex items-center gap-1.5 justify-self-start">
                                    </div>
                                    <span className="justify-self-center px-3.5 py-0.5 rounded bg-slate-800 border border-slate-600 text-[10px] font-bold tracking-wider text-slate-200">
                                        POS
                                    </span>
                                    <div className="flex items-center gap-1.5 justify-self-end">
                                        {PHASE_ORDER.map((p, idx) => (
                                            <button
                                                key={p}
                                                type="button"
                                                onClick={() => {
                                                    hasCompletedRef.current = false;
                                                    setPhaseIndex(idx);
                                                    setIsClicking(false);
                                                    setShowEffects(false);
                                                    setEffectStep(0);
                                                }}
                                                className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                                                style={{
                                                    width: idx === phaseIndex ? '18px' : '6px',
                                                    backgroundColor: idx === phaseIndex ? primaryColor : 'rgba(148,163,184,0.4)',
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Angled Trapezoid POS Neck Stand & Heavy Countertop Base with Curved Cast Shadows */}
                            <div
                                className="relative z-10 w-[220px] h-[76px] -mt-1.5 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-800 to-slate-900 shadow-[0_14px_24px_-6px_rgba(0,0,0,0.65)]"
                                style={{
                                    clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
                                    backgroundImage:
                                        'linear-gradient(180deg, rgba(2,6,23,0.98) 0%, rgba(15,23,42,0.88) 38%, rgba(30,41,59,0.92) 72%, rgba(2,6,23,0.98) 100%), linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(148,163,184,0.14) 50%, rgba(0,0,0,0.55) 100%)',
                                }}
                            >
                                <div
                                    className="absolute -top-3 inset-x-0 h-8 rounded-b-[100%] blur-[2px]"
                                    style={{
                                        background: 'radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 55%, transparent 100%)',
                                    }}
                                />
                            </div>
                            <div
                                className="relative z-10 w-[370px] h-[38px] -mt-1.5 rounded-2xl bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 border-t border-slate-500/40 shadow-[0_22px_36px_-8px_rgba(15,23,42,0.75)] overflow-hidden"
                                style={{ transform: 'perspective(500px) rotateX(28deg)' }}
                            >
                                <div
                                    className="mx-auto w-[230px] h-4 -mt-1 rounded-b-full blur-[3px]"
                                    style={{
                                        background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, transparent 75%)',
                                    }}
                                />
                            </div>
                            <div
                                className="w-[420px] h-5 -mt-2 rounded-full blur-md pointer-events-none"
                                style={{
                                    background: isDark
                                        ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, transparent 72%)'
                                        : 'radial-gradient(ellipse at center, rgba(15,23,42,0.42) 0%, transparent 72%)',
                                }}
                            />
                        </div>

                        {showEffects && renderTimelinePanel()}
                    </div>
                );
            })()}
        </div>
    );
}
