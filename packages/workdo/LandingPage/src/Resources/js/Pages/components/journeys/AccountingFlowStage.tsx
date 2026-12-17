import React, { useEffect, useRef, useState } from 'react';
import {
    ArrowDown,
    BookOpen,
    CheckCircle2,
    CreditCard,
    FileText,
    Landmark,
    Loader2,
    Pause,
    Play,
    Receipt,
    RotateCcw,
    ShoppingBag,
    TrendingDown,
    TrendingUp,
    Warehouse,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { hexToRgba } from '../utils';

interface AccountingFlowStageProps {
    primaryColor: string;
    secondaryColor: string;
    isSolid: boolean;
    isDark: boolean;
    isSectionActive: boolean;
}

type AccountingStagePhase = 'invoices' | 'payments' | 'profit_loss';

const STAGES: { key: AccountingStagePhase; label: string }[] = [
    { key: 'invoices', label: '1. Sales & Purchase Invoices' },
    { key: 'payments', label: '2. Customer & Vendor Payments' },
    { key: 'profit_loss', label: '3. Profit & Loss Statement' },
];

export default function AccountingFlowStage({
    primaryColor,
    secondaryColor,
    isSolid,
    isDark,
    isSectionActive,
}: AccountingFlowStageProps) {
    const { t } = useTranslation();
    const [stageIndex, setStageIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [warehouseSubPhase, setWarehouseSubPhase] = useState<'selecting' | 'loading' | 'loaded'>('selecting');
    const prevSectionActiveRef = useRef(isSectionActive);
    const hasCompletedRef = useRef(false);

    const activeStage = STAGES[stageIndex].key;

    // Step 1 sub-animation: Warehouse selected -> loading products -> products loaded
    useEffect(() => {
        if (stageIndex !== 0) {
            setWarehouseSubPhase('loaded');
            return;
        }
        setWarehouseSubPhase('selecting');
        if (!isSectionActive || !isPlaying) {
            setWarehouseSubPhase('loaded');
            return;
        }

        const t1 = setTimeout(() => setWarehouseSubPhase('loading'), 650);
        const t2 = setTimeout(() => setWarehouseSubPhase('loaded'), 1750);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, [stageIndex, isSectionActive, isPlaying]);

    // Restart from step 1 when returning to this section after completing all steps
    useEffect(() => {
        const wasActive = prevSectionActiveRef.current;
        prevSectionActiveRef.current = isSectionActive;

        if (!wasActive && isSectionActive && hasCompletedRef.current) {
            hasCompletedRef.current = false;
            setStageIndex(0);
            setIsPlaying(true);
        }
    }, [isSectionActive]);

    // Auto-advance through the 3 Accounting stages and stop at the last stage
    useEffect(() => {
        if (!isSectionActive || !isPlaying) return;
        const duration = stageIndex === 0 ? 3400 : 2800;
        const timer = setTimeout(() => {
            if (stageIndex >= STAGES.length - 1) {
                hasCompletedRef.current = true;
                setIsPlaying(false);
            } else {
                setStageIndex((prev) => prev + 1);
            }
        }, duration);
        return () => clearTimeout(timer);
    }, [stageIndex, isSectionActive, isPlaying]);

    const showPayments = stageIndex >= 1;
    const showProfitLoss = stageIndex >= 2;

    return (
        <div className="relative w-full max-w-6xl mx-auto space-y-3">
            <style>{`
                @keyframes acc-flow-dash {
                    to {
                        stroke-dashoffset: -32;
                    }
                }
            `}</style>
            {/* Stage Pill Switcher & Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                    {STAGES.map((stage, idx) => {
                        const isActive = idx === stageIndex;
                        const isDone = idx < stageIndex;
                        return (
                            <button
                                key={stage.key}
                                type="button"
                                onClick={() => {
                                    hasCompletedRef.current = false;
                                    setStageIndex(idx);
                                }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all duration-300 cursor-pointer"
                                style={
                                    isActive
                                        ? {
                                            background: isSolid
                                                ? primaryColor
                                                : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                                            borderColor: primaryColor,
                                            color: '#ffffff',
                                            boxShadow: `0 8px 20px -6px ${hexToRgba(primaryColor, 0.45)}`,
                                        }
                                        : isDone
                                            ? {
                                                borderColor: hexToRgba(primaryColor, 0.35),
                                                backgroundColor: hexToRgba(primaryColor, 0.1),
                                                color: primaryColor,
                                            }
                                            : {
                                                borderColor: isDark ? '#27272a' : '#e5e7eb',
                                                backgroundColor: isDark ? 'rgba(24,24,27,0.7)' : '#ffffff',
                                                color: isDark ? '#a1a1aa' : '#64748b',
                                            }
                                }
                            >
                                {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                                <span>{t(stage.label)}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            if (!isPlaying && stageIndex >= STAGES.length - 1) {
                                hasCompletedRef.current = false;
                                setStageIndex(0);
                            }
                            setIsPlaying((p) => !p);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${isDark
                            ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{isPlaying ? t('Pause') : t('Play')}</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            hasCompletedRef.current = false;
                            setStageIndex(0);
                            setIsPlaying(true);
                        }}
                        aria-label={t('Replay')}
                        className={`inline-flex items-center justify-center rounded-full border p-1.5 transition-colors cursor-pointer ${isDark
                            ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Dual-Stream Architecture: Sales & Revenue Track (Left) + Purchase & Expense Track (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* LEFT STREAM: Sales Invoice -> Customer Payment */}
                <div
                    className="rounded-3xl border p-4 sm:p-5 backdrop-blur-xl transition-all duration-500 space-y-2.5"
                    style={{
                        borderColor: hexToRgba('#10b981', 0.35),
                        backgroundColor: isDark ? 'rgba(24, 24, 27, 0.85)' : 'rgba(255, 255, 255, 0.94)',
                    }}
                >
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                {t('Sales & Revenue Stream')}
                            </div>
                            <div className="text-sm font-extrabold text-foreground">
                                {t('Sales Invoice → Customer Payment')}
                            </div>
                        </div>
                    </div>

                    {/* Card 1: Create Sales Invoice */}
                    <div
                        className={`rounded-2xl border p-4 transition-all duration-500 ${activeStage === 'invoices' ? 'ring-2 ring-emerald-500/30 shadow-md' : ''
                            }`}
                        style={{
                            borderColor: activeStage === 'invoices' ? '#10b981' : isDark ? '#27272a' : '#e5e7eb',
                            backgroundColor: isDark ? 'rgba(9,9,11,0.6)' : '#f8fafc',
                        }}
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
                                <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
                                {t('Create Sales Invoice')}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                                SI-2026-01-007
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] mb-2.5">
                            <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800">
                                <div className="text-[10px] text-muted-foreground">{t('Customer')}</div>
                                <div className="font-semibold text-foreground truncate">Sarah Johnson</div>
                            </div>
                            <div
                                className="p-2 rounded-lg bg-white dark:bg-zinc-900 border transition-colors"
                                style={{
                                    borderColor:
                                        activeStage === 'invoices' && warehouseSubPhase !== 'loaded'
                                            ? '#10b981'
                                            : isDark
                                                ? '#27272a'
                                                : 'rgba(229,231,235,0.7)',
                                }}
                            >
                                <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                                    <Warehouse className="w-2.5 h-2.5" />
                                    {t('Warehouse')}
                                </div>
                                <div className="font-semibold text-foreground truncate">
                                    {warehouseSubPhase === 'selecting'
                                        ? t('Select Warehouse...')
                                        : t('East Coast Logistics Hub')}
                                </div>
                            </div>
                        </div>

                        {/* Product loading state on warehouse change -> Loaded product */}
                        {warehouseSubPhase === 'loading' ? (
                            <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white dark:bg-zinc-900 border border-dashed border-emerald-500/40 text-xs text-emerald-600 dark:text-emerald-400">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>{t('Loading warehouse products...')}</span>
                            </div>
                        ) : warehouseSubPhase === 'selecting' ? (
                            <div className="p-3 rounded-xl bg-white/60 dark:bg-zinc-900/60 border border-dashed border-gray-200 dark:border-zinc-800 text-center text-[11px] text-muted-foreground">
                                {t('Change warehouse to load available products...')}
                            </div>
                        ) : (
                            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800 text-xs animate-in fade-in duration-300">
                                <div className="min-w-0">
                                    <div className="font-bold text-foreground">{t('Smartphone')} × 1</div>
                                    <div className="text-[10px] text-muted-foreground">{t('Stock: 93 • GST 18% + VAT 12% ($210.00)')}</div>
                                </div>
                                <div className="text-end shrink-0">
                                    <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">$909.99</div>
                                    <div className="text-[10px] text-muted-foreground">{t('Invoice Created')}</div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Step 2: Customer Payment (Invisible until Step 2) */}
                    {showPayments && (
                        <div className="space-y-2.5 animate-in fade-in slide-in-from-top-4 duration-500">
                            <div className="flex items-center justify-center">
                                <div className="w-7 h-7 rounded-full flex items-center justify-center bg-emerald-500 text-white shadow-sm">
                                    <ArrowDown className="w-3.5 h-3.5" />
                                </div>
                            </div>

                            <div
                                className={`rounded-2xl border p-4 transition-all duration-500 ${activeStage === 'payments' ? 'ring-2 ring-emerald-500/30 shadow-md' : ''
                                    }`}
                                style={{
                                    borderColor: activeStage === 'payments' ? '#10b981' : isDark ? '#27272a' : '#e5e7eb',
                                    backgroundColor: isDark ? 'rgba(9,9,11,0.6)' : '#f8fafc',
                                }}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
                                        <CreditCard className="w-4 h-4 text-emerald-500 shrink-0" />
                                        {t('Create Customer Payment')}
                                    </span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                                        {t('Paid')}
                                    </span>
                                </div>

                                <div className="space-y-2 text-[11px]">
                                    <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800">
                                        <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                                            <Landmark className="w-3 h-3 text-emerald-500" />
                                            {t('Bank Account')}
                                        </div>
                                        <div className="font-semibold text-foreground">
                                            {t('Business Checking Account (1234567890)')}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800">
                                        <span className="font-medium text-foreground">
                                            SI-2026-01-007 • Sarah Johnson
                                        </span>
                                        <span className="font-bold text-foreground">$909.99</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-1 px-1 text-xs font-extrabold">
                                        <span className="text-muted-foreground">{t('Total Payment Received')}</span>
                                        <span className="text-emerald-600 dark:text-emerald-400">+$909.99</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* RIGHT STREAM: Purchase Invoice -> Vendor Payment */}
                <div
                    className="rounded-3xl border p-4 sm:p-5 backdrop-blur-xl transition-all duration-500 space-y-2.5"
                    style={{
                        borderColor: hexToRgba('#f43f5e', 0.3),
                        backgroundColor: isDark ? 'rgba(24, 24, 27, 0.85)' : 'rgba(255, 255, 255, 0.94)',
                    }}
                >
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                            <TrendingDown className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-rose-600 dark:text-rose-400">
                                {t('Purchase & Expense Stream')}
                            </div>
                            <div className="text-sm font-extrabold text-foreground">
                                {t('Purchase Invoice → Vendor Payment')}
                            </div>
                        </div>
                    </div>

                    {/* Card 1: Create Purchase Invoice */}
                    <div
                        className={`rounded-2xl border p-4 transition-all duration-500 ${activeStage === 'invoices' ? 'ring-2 ring-rose-500/30 shadow-md' : ''
                            }`}
                        style={{
                            borderColor: activeStage === 'invoices' ? '#f43f5e' : isDark ? '#27272a' : '#e5e7eb',
                            backgroundColor: isDark ? 'rgba(9,9,11,0.6)' : '#f8fafc',
                        }}
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
                                <ShoppingBag className="w-4 h-4 text-rose-500 shrink-0" />
                                {t('Create Purchase Invoice')}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400 shrink-0">
                                PI-2026-01-008
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] mb-2.5">
                            <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800">
                                <div className="text-[10px] text-muted-foreground">{t('Vendor')}</div>
                                <div className="font-semibold text-foreground truncate">Alex Vendor</div>
                            </div>
                            <div
                                className="p-2 rounded-lg bg-white dark:bg-zinc-900 border transition-colors"
                                style={{
                                    borderColor:
                                        activeStage === 'invoices' && warehouseSubPhase !== 'loaded'
                                            ? '#f43f5e'
                                            : isDark
                                                ? '#27272a'
                                                : 'rgba(229,231,235,0.7)',
                                }}
                            >
                                <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                                    <Warehouse className="w-2.5 h-2.5" />
                                    {t('Warehouse')}
                                </div>
                                <div className="font-semibold text-foreground truncate">
                                    {warehouseSubPhase === 'selecting'
                                        ? t('Select Warehouse...')
                                        : t('Central Distribution Center')}
                                </div>
                            </div>
                        </div>

                        {warehouseSubPhase === 'loading' ? (
                            <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white dark:bg-zinc-900 border border-dashed border-rose-500/40 text-xs text-rose-600 dark:text-rose-400">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>{t('Loading warehouse products...')}</span>
                            </div>
                        ) : warehouseSubPhase === 'selecting' ? (
                            <div className="p-3 rounded-xl bg-white/60 dark:bg-zinc-900/60 border border-dashed border-gray-200 dark:border-zinc-800 text-center text-[11px] text-muted-foreground">
                                {t('Change warehouse to load available products...')}
                            </div>
                        ) : (
                            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800 text-xs animate-in fade-in duration-300">
                                <div className="min-w-0">
                                    <div className="font-bold text-foreground">{t('Smartphone')} × 1</div>
                                    <div className="text-[10px] text-muted-foreground">{t('Unit $450.00 + Tax $135.00')}</div>
                                </div>
                                <div className="text-end shrink-0">
                                    <div className="text-sm font-extrabold text-rose-600 dark:text-rose-400">$585.00</div>
                                    <div className="text-[10px] text-muted-foreground">{t('Purchase Created')}</div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Step 2: Vendor Payment (Invisible until Step 2) */}
                    {showPayments && (
                        <div className="space-y-2.5 animate-in fade-in slide-in-from-top-4 duration-500">
                            <div className="flex items-center justify-center">
                                <div className="w-7 h-7 rounded-full flex items-center justify-center bg-rose-500 text-white shadow-sm">
                                    <ArrowDown className="w-3.5 h-3.5" />
                                </div>
                            </div>

                            <div
                                className={`rounded-2xl border p-4 transition-all duration-500 ${activeStage === 'payments' ? 'ring-2 ring-rose-500/30 shadow-md' : ''
                                    }`}
                                style={{
                                    borderColor: activeStage === 'payments' ? '#f43f5e' : isDark ? '#27272a' : '#e5e7eb',
                                    backgroundColor: isDark ? 'rgba(9,9,11,0.6)' : '#f8fafc',
                                }}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
                                        <Receipt className="w-4 h-4 text-rose-500 shrink-0" />
                                        {t('Create Vendor Payment')}
                                    </span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400 shrink-0">
                                        {t('Paid')}
                                    </span>
                                </div>

                                <div className="space-y-2 text-[11px]">
                                    <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800">
                                        <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                                            <Landmark className="w-3 h-3 text-rose-500" />
                                            {t('Bank Account')}
                                        </div>
                                        <div className="font-semibold text-foreground">
                                            {t('Business Checking Account (1234567890)')}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800">
                                        <span className="font-medium text-foreground">
                                            PI-2026-01-008 • Alex Vendor
                                        </span>
                                        <span className="font-bold text-foreground">$585.00</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-1 px-1 text-xs font-extrabold">
                                        <span className="text-muted-foreground">{t('Total Payment Sent')}</span>
                                        <span className="text-rose-600 dark:text-rose-400">-$585.00</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Step 3: Profit & Loss Statement (Invisible until Step 3, populated with exact Sales & Purchase account entries) */}
            {showProfitLoss && (
                <div className="-mt-3 animate-in fade-in slide-in-from-bottom-6 duration-700">
                    {/* Desktop Data-Flow Edges: Customer Payment (Left) + Vendor Payment (Right) -> Profit & Loss */}
                    <div className="relative hidden lg:block w-full h-[96px]">
                        <div className="relative w-full h-full rtl:-scale-x-100">
                            <svg
                                viewBox="0 0 1000 96"
                                preserveAspectRatio="none"
                                className="w-full h-full overflow-visible"
                                aria-hidden="true"
                            >
                                {/* Subtle static base tracks */}
                                <path
                                    d="M 245 0 C 245 46, 500 28, 500 56 L 500 96"
                                    fill="none"
                                    stroke="#10b981"
                                    strokeOpacity={0.22}
                                    strokeWidth="2.5"
                                    vectorEffect="non-scaling-stroke"
                                />
                                <path
                                    d="M 755 0 C 755 46, 500 28, 500 56 L 500 96"
                                    fill="none"
                                    stroke="#f43f5e"
                                    strokeOpacity={0.22}
                                    strokeWidth="2.5"
                                    vectorEffect="non-scaling-stroke"
                                />

                                {/* Animated flowing data dashes */}
                                <path
                                    d="M 245 0 C 245 46, 500 28, 500 56 L 500 96"
                                    fill="none"
                                    stroke="#10b981"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeDasharray="8 8"
                                    vectorEffect="non-scaling-stroke"
                                    style={{ animation: 'acc-flow-dash 1.1s linear infinite' }}
                                />
                                <path
                                    d="M 755 0 C 755 46, 500 28, 500 56 L 500 96"
                                    fill="none"
                                    stroke="#f43f5e"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeDasharray="8 8"
                                    vectorEffect="non-scaling-stroke"
                                    style={{ animation: 'acc-flow-dash 1.1s linear infinite' }}
                                />
                            </svg>

                            {/* Source anchor dots under Customer & Vendor Payment cards */}
                            <span
                                className="absolute top-0 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
                                style={{ left: '24.5%' }}
                            />
                            <span
                                className="absolute top-0 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-rose-500 ring-4 ring-rose-500/20"
                                style={{ left: '75.5%' }}
                            />
                        </div>

                        {/* Target entry dot on top of Profit & Loss card */}
                        <span
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full border-2 border-white dark:border-zinc-950 shadow-sm z-10"
                            style={{ backgroundColor: primaryColor }}
                        />
                    </div>

                    {/* Mobile / Tablet Vertical Flow Connector */}
                    <div className="flex lg:hidden flex-col items-center py-1">
                        <div
                            className="w-0.5 h-6 border-s-2 border-dashed"
                            style={{ borderColor: primaryColor }}
                        />
                        <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: primaryColor }}
                        />
                    </div>

                    <div
                        className="rounded-3xl border p-4 sm:p-5 backdrop-blur-xl shadow-xl space-y-3"
                        style={{
                            borderColor: primaryColor,
                            backgroundColor: isDark ? 'rgba(24, 24, 27, 0.92)' : 'rgba(255, 255, 255, 0.97)',
                        }}
                    >
                        {/* 3 KPI Summary Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                            <div className="p-4 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/25 flex items-center justify-between">
                                <div>
                                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">{t('Total Revenue')}</div>
                                    <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">$909.99</div>
                                    <div className="text-[11px] text-emerald-700/70 dark:text-emerald-300/70">{t('From Sales Invoice SI-2026-01-007')}</div>
                                </div>
                                <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>

                            <div className="p-4 rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/70 dark:bg-rose-950/25 flex items-center justify-between">
                                <div>
                                    <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">{t('Total Expenses')}</div>
                                    <div className="text-xl font-extrabold text-rose-600 dark:text-rose-400 mt-0.5">$585.00</div>
                                    <div className="text-[11px] text-rose-700/70 dark:text-rose-300/70">{t('From Purchase Invoice PI-2026-01-008')}</div>
                                </div>
                                <TrendingDown className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                            </div>

                            <div className="p-4 rounded-2xl border border-blue-200/80 dark:border-blue-900/50 bg-blue-50/70 dark:bg-blue-950/25 flex items-center justify-between">
                                <div>
                                    <div className="text-xs font-semibold text-blue-700 dark:text-blue-300">{t('Net Profit')}</div>
                                    <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400 mt-0.5">$324.99</div>
                                    <div className="text-[11px] text-blue-700/70 dark:text-blue-300/70">{t('Revenue minus Expenses')}</div>
                                </div>
                                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                        </div>

                        {/* Statement of Profit or Loss: Related Account Entries */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            {/* Revenue Accounts */}
                            <div className="rounded-2xl border border-gray-200/80 dark:border-zinc-800 overflow-hidden">
                                <div className="px-4 py-2.5 bg-gray-50 dark:bg-zinc-900 font-bold text-foreground flex justify-between border-b border-gray-200/70 dark:border-zinc-800">
                                    <span>{t('Revenue')}</span>
                                    <span>{t('Amount')}</span>
                                </div>
                                <div className="divide-y divide-gray-100 dark:divide-zinc-800">
                                    <div className="px-4 py-2.5 flex flex-wrap justify-between items-center gap-2">
                                        <div>
                                            <span className="font-semibold text-foreground">Sales Revenue - 4100</span>
                                            <span className="ms-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                                                SI-2026-01-007
                                            </span>
                                        </div>
                                        <span className="font-bold text-foreground">$699.99</span>
                                    </div>
                                    <div className="px-4 py-2.5 flex flex-wrap justify-between items-center gap-2">
                                        <span className="text-foreground">Sales Tax Collected (GST & VAT)</span>
                                        <span className="font-semibold text-foreground">$210.00</span>
                                    </div>
                                    <div className="px-4 py-2.5 flex justify-between bg-emerald-50/70 dark:bg-emerald-950/25 font-extrabold text-emerald-700 dark:text-emerald-400">
                                        <span>{t('Total Revenue')}</span>
                                        <span>$909.99</span>
                                    </div>
                                </div>
                            </div>

                            {/* Expense Accounts */}
                            <div className="rounded-2xl border border-gray-200/80 dark:border-zinc-800 overflow-hidden">
                                <div className="px-4 py-2.5 bg-gray-50 dark:bg-zinc-900 font-bold text-foreground flex justify-between border-b border-gray-200/70 dark:border-zinc-800">
                                    <span>{t('Expenses')}</span>
                                    <span>{t('Amount')}</span>
                                </div>
                                <div className="divide-y divide-gray-100 dark:divide-zinc-800">
                                    <div className="px-4 py-2.5 flex flex-wrap justify-between items-center gap-2">
                                        <div>
                                            <span className="font-semibold text-foreground">Cost of Goods Sold - 5100</span>
                                            <span className="ms-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400">
                                                PI-2026-01-008
                                            </span>
                                        </div>
                                        <span className="font-bold text-foreground">$450.00</span>
                                    </div>
                                    <div className="px-4 py-2.5 flex flex-wrap justify-between items-center gap-2">
                                        <span className="text-foreground">Purchase Tax Paid (GST & VAT)</span>
                                        <span className="font-semibold text-foreground">$135.00</span>
                                    </div>
                                    <div className="px-4 py-2.5 flex justify-between bg-rose-50/70 dark:bg-rose-950/25 font-extrabold text-rose-700 dark:text-rose-400">
                                        <span>{t('Total Expenses')}</span>
                                        <span>$585.00</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-3 flex items-center justify-center">
                        <div
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-md"
                            style={{
                                backgroundColor: primaryColor,
                                boxShadow: `0 8px 20px -6px ${hexToRgba(primaryColor, 0.45)}`,
                            }}
                        >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{t('Double Entry • Profit & Loss Statement Updated')}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
