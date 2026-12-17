import React from 'react';
import {
    ArrowRight,
    BadgeCheck,
    BookOpen,
    Briefcase,
    CheckCircle2,
    Clock,
    FileSpreadsheet,
    FolderKanban,
    Landmark,
    Layers,
    Package,
    UserCheck,
    Users,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { hexToRgba } from '../utils';

interface StageProps {
    safeActive: number;
    subPhase: 0 | 1 | 2;
    primaryColor: string;
    secondaryColor: string;
    isSolid: boolean;
    isDark: boolean;
    onSelectStep: (idx: number) => void;
}

/**
 * Accounting Journey Stage: Financial Ledger & Document Flow Sheet
 */
export function AccountingStage({
    safeActive,
    subPhase,
    primaryColor,
    secondaryColor,
    isSolid,
    isDark,
    onSelectStep,
}: StageProps) {
    const { t } = useTranslation();

    const docs = [
        { icon: Package, label: t('Product & Service') },
        { icon: FileSpreadsheet, label: t('Sales Invoice') },
        { icon: Landmark, label: t('Account & Bank') },
        { icon: BookOpen, label: t('Double Entry') },
    ];

    return (
        <div
            className="relative rounded-3xl border p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-5"
            style={{
                borderColor: hexToRgba(primaryColor, 0.3),
                backgroundColor: isDark ? 'rgba(24, 24, 27, 0.9)' : 'rgba(255, 255, 255, 0.96)',
            }}
        >
            {/* Connected Document Pipeline */}
            <div className="grid grid-cols-4 gap-2">
                {docs.map((doc, idx) => {
                    const Icon = doc.icon;
                    const active = idx === safeActive;
                    const done = idx < safeActive;
                    return (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => onSelectStep(idx)}
                            className="flex flex-col items-center text-center p-2.5 rounded-2xl border transition-all duration-300 cursor-pointer"
                            style={{
                                borderColor: active ? primaryColor : hexToRgba(primaryColor, done ? 0.35 : 0.14),
                                backgroundColor: active
                                    ? hexToRgba(primaryColor, 0.12)
                                    : isDark
                                    ? 'rgba(39,39,42,0.5)'
                                    : '#f8fafc',
                            }}
                        >
                            <div
                                className="w-8 h-8 rounded-xl flex items-center justify-center mb-1.5"
                                style={
                                    active
                                        ? { backgroundColor: primaryColor, color: '#ffffff' }
                                        : { backgroundColor: hexToRgba(primaryColor, 0.1), color: primaryColor }
                                }
                            >
                                <Icon className="w-4 h-4" />
                            </div>
                            <span className="text-[11px] font-bold text-foreground leading-tight">{doc.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Accounting Ledger Sheet Simulation */}
            <div className="rounded-2xl border border-gray-200/80 dark:border-zinc-800 overflow-hidden">
                <div
                    className="px-4 py-2.5 flex items-center justify-between text-xs font-bold text-white"
                    style={{
                        background: isSolid
                            ? primaryColor
                            : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                    }}
                >
                    <span>
                        {safeActive === 0 && t('ProductService • Catalog & Tax Setup')}
                        {safeActive === 1 && t('Sales • Proposal #PROP-2041 → Invoice #INV-1089')}
                        {safeActive === 2 && t('Account • Banking, Receipts & Vendor Bills')}
                        {safeActive === 3 && t('Double Entry • General Ledger & Trial Balance')}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px]">
                        {subPhase >= 2 ? t('Posted') : t('Live')}
                    </span>
                </div>

                <div className="p-4 space-y-3 bg-gray-50/50 dark:bg-zinc-900/50">
                    {safeActive === 0 && (
                        <>
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800">
                                <div>
                                    <div className="text-xs font-bold text-foreground">{t('Cloud ERP License')}</div>
                                    <div className="text-[11px] text-muted-foreground">{t('Tax: 18% VAT • Unit: Seat')}</div>
                                </div>
                                <span className="text-xs font-extrabold" style={{ color: primaryColor }}>\$299.00</span>
                            </div>
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800">
                                <div>
                                    <div className="text-xs font-bold text-foreground">{t('Implementation Service')}</div>
                                    <div className="text-[11px] text-muted-foreground">{t('Category: Consulting')}</div>
                                </div>
                                <span className="text-xs font-extrabold" style={{ color: primaryColor }}>\$1,200.00</span>
                            </div>
                        </>
                    )}

                    {safeActive === 1 && (
                        <>
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800">
                                <div>
                                    <div className="text-xs font-bold text-foreground">{t('Proposal #PROP-2041')}</div>
                                    <div className="text-[11px] text-muted-foreground">{t('Acme Corp • Approved')}</div>
                                </div>
                                <ArrowRight className="w-4 h-4 rtl:rotate-180" style={{ color: primaryColor }} />
                            </div>
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white dark:bg-zinc-950 border" style={{ borderColor: primaryColor }}>
                                <div>
                                    <div className="text-xs font-bold text-foreground">{t('Sales Invoice #INV-1089')}</div>
                                    <div className="text-[11px] text-muted-foreground">{t('Includes 18% Tax • Synced to Account')}</div>
                                </div>
                                <span className="text-xs font-extrabold" style={{ color: primaryColor }}>\$1,768.82</span>
                            </div>
                        </>
                    )}

                    {safeActive === 2 && (
                        <>
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800">
                                <div>
                                    <div className="text-xs font-bold text-foreground">{t('Customer Payment #PAY-412')}</div>
                                    <div className="text-[11px] text-muted-foreground">{t('Main Business Bank')}</div>
                                </div>
                                <span className="text-xs font-extrabold text-emerald-500">+\$1,768.82</span>
                            </div>
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800">
                                <div>
                                    <div className="text-xs font-bold text-foreground">{t('Vendor Bill #BILL-209')}</div>
                                    <div className="text-[11px] text-muted-foreground">{t('Cloud Hosting • Paid')}</div>
                                </div>
                                <span className="text-xs font-extrabold text-rose-500">-\$340.00</span>
                            </div>
                        </>
                    )}

                    {safeActive === 3 && (
                        <div className="rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800 overflow-hidden text-xs">
                            <div className="grid grid-cols-3 px-3 py-2 bg-gray-100/80 dark:bg-zinc-900 font-bold text-muted-foreground">
                                <span>{t('Account')}</span>
                                <span className="text-right">{t('Debit')}</span>
                                <span className="text-right">{t('Credit')}</span>
                            </div>
                            <div className="grid grid-cols-3 px-3 py-2 border-t border-gray-100 dark:border-zinc-800">
                                <span className="font-semibold text-foreground">1020 Receivable</span>
                                <span className="text-right font-mono font-bold text-foreground">\$1,768.82</span>
                                <span className="text-right font-mono text-muted-foreground">—</span>
                            </div>
                            <div className="grid grid-cols-3 px-3 py-2 border-t border-gray-100 dark:border-zinc-800">
                                <span className="font-semibold text-foreground">4010 Sales Revenue</span>
                                <span className="text-right font-mono text-muted-foreground">—</span>
                                <span className="text-right font-mono font-bold" style={{ color: primaryColor }}>\$1,768.82</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div
                className="flex items-center justify-between px-4 py-2.5 rounded-2xl border text-xs font-bold"
                style={{ borderColor: hexToRgba(primaryColor, 0.25), backgroundColor: hexToRgba(primaryColor, 0.08) }}
            >
                <span className="flex items-center gap-2 text-foreground">
                    <BadgeCheck className="w-4 h-4" style={{ color: primaryColor }} />
                    {t('Chart of Accounts & P&L Synced')}
                </span>
                <span style={{ color: primaryColor }}>{t('Balanced')}</span>
            </div>
        </div>
    );
}

/**
 * Projects Journey Stage: Interactive Taskly Kanban Workspace
 */
export function ProjectsStage({
    safeActive,
    subPhase,
    primaryColor,
    secondaryColor,
    isSolid,
    isDark,
}: StageProps) {
    const { t } = useTranslation();

    const columns = [
        {
            name: t('To Do'),
            tasks: [
                { title: t('Milestone Kickoff'), tag: t('Planning'), active: safeActive === 0 },
                { title: t('Client Portal Setup'), tag: t('Client'), active: safeActive === 0 && subPhase >= 1 },
            ],
        },
        {
            name: t('In Progress'),
            tasks: [
                { title: t('API Data Migration'), tag: t('Sprint 2'), active: safeActive === 1 },
                { title: t('Bug #BG-42 Fix'), tag: t('QA Stage'), active: safeActive === 2 },
            ],
        },
        {
            name: t('Done'),
            tasks: [
                { title: t('Role Matrix'), tag: t('Approved'), active: safeActive >= 1 && subPhase >= 2 },
                { title: t('Final Project Report'), tag: '86%', active: safeActive === 3 },
            ],
        },
    ];

    return (
        <div
            className="relative rounded-3xl border p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-4"
            style={{
                borderColor: hexToRgba(primaryColor, 0.3),
                backgroundColor: isDark ? 'rgba(24, 24, 27, 0.9)' : 'rgba(255, 255, 255, 0.96)',
            }}
        >
            {/* Workspace Header */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-200/70 dark:border-zinc-800">
                <div className="flex items-center gap-2.5">
                    <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                        style={{
                            background: isSolid ? primaryColor : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                        }}
                    >
                        <FolderKanban className="w-4 h-4" />
                    </div>
                    <div>
                        <div className="text-sm font-bold text-foreground">{t('ERP Rollout Q4')}</div>
                        <div className="text-[11px] text-muted-foreground">{t('Taskly Workspace • 6 Members')}</div>
                    </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full" style={{ backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>34.5h</span>
                </div>
            </div>

            {/* 3-Column Kanban Board */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {columns.map((col) => (
                    <div
                        key={col.name}
                        className="p-3 rounded-2xl border border-gray-200/70 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 space-y-2.5"
                    >
                        <div className="flex items-center justify-between text-xs font-bold text-foreground">
                            <span>{col.name}</span>
                            <Layers className="w-3.5 h-3.5 text-muted-foreground" />
                        </div>
                        {col.tasks.map((task) => (
                            <div
                                key={task.title}
                                className="p-2.5 rounded-xl border transition-all duration-500"
                                style={{
                                    borderColor: task.active ? primaryColor : isDark ? '#27272a' : '#e5e7eb',
                                    backgroundColor: task.active
                                        ? hexToRgba(primaryColor, isDark ? 0.16 : 0.08)
                                        : isDark
                                        ? '#09090b'
                                        : '#ffffff',
                                }}
                            >
                                <div className="text-xs font-bold text-foreground">{task.title}</div>
                                <span
                                    className="inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                                    style={{ backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }}
                                >
                                    {task.tag}
                                </span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* Completion Bar */}
            <div className="p-3 rounded-2xl border" style={{ borderColor: hexToRgba(primaryColor, 0.25), backgroundColor: hexToRgba(primaryColor, 0.06) }}>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span className="text-foreground">{t('Milestone & Project Progress')}</span>
                    <span style={{ color: primaryColor }}>{safeActive === 0 ? '25%' : safeActive === 1 ? '55%' : safeActive === 2 ? '75%' : '86%'}</span>
                </div>
                <div className="h-2 rounded-full bg-gray-200 dark:bg-zinc-800 overflow-hidden">
                    <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                            width: safeActive === 0 ? '25%' : safeActive === 1 ? '55%' : safeActive === 2 ? '75%' : '86%',
                            background: isSolid ? primaryColor : `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

/**
 * Employee Onboarding Journey Stage: Recruitment Pipeline -> HRM Employee ID Card
 */
export function OnboardingStage({
    safeActive,
    subPhase,
    primaryColor,
    secondaryColor,
    isSolid,
    isDark,
}: StageProps) {
    const { t } = useTranslation();

    return (
        <div
            className="relative rounded-3xl border p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-4"
            style={{
                borderColor: hexToRgba(primaryColor, 0.3),
                backgroundColor: isDark ? 'rgba(24, 24, 27, 0.9)' : 'rgba(255, 255, 255, 0.96)',
            }}
        >
            {/* Candidate / Employee Profile Card */}
            <div
                className="rounded-2xl p-4 text-white flex items-center justify-between gap-3 shadow-lg"
                style={{
                    background: isSolid
                        ? primaryColor
                        : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                }}
            >
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center font-extrabold text-base">
                        SJ
                    </div>
                    <div>
                        <div className="text-sm font-bold">Sarah Jenkins</div>
                        <div className="text-xs opacity-90">
                            {safeActive < 3 ? t('Senior Product Designer • Candidate') : t('Employee #EMP-094 • Active in HRM')}
                        </div>
                    </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold">
                    {safeActive === 0 && t('Applied')}
                    {safeActive === 1 && t('Round 2')}
                    {safeActive === 2 && t('Offer Accepted')}
                    {safeActive === 3 && t('Onboarded')}
                </span>
            </div>

            {/* Stage-Specific Onboarding Content */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                        <Briefcase className="w-4 h-4" style={{ color: primaryColor }} />
                        <span>{t('Recruitment Pipeline')}</span>
                    </div>
                    {[
                        { label: t('Job Posting & Screening'), done: safeActive >= 0 },
                        { label: t('Interview & Assessment'), done: safeActive >= 1 },
                        { label: t('Offer & Checklist'), done: safeActive >= 2 },
                    ].map((row) => (
                        <div key={row.label} className="flex items-center gap-2 text-xs">
                            <CheckCircle2
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: row.done ? primaryColor : '#9ca3af' }}
                            />
                            <span className={row.done ? 'font-semibold text-foreground' : 'text-muted-foreground'}>
                                {row.label}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                        <UserCheck className="w-4 h-4" style={{ color: primaryColor }} />
                        <span>{t('HRM Activation')}</span>
                    </div>
                    {[
                        { label: t('Shift & Attendance'), active: safeActive === 3 || (safeActive === 2 && subPhase >= 2) },
                        { label: t('Leave Balance (18d)'), active: safeActive === 3 },
                        { label: t('Salary & Payslip Ready'), active: safeActive === 3 && subPhase >= 1 },
                    ].map((row) => (
                        <div key={row.label} className="flex items-center gap-2 text-xs">
                            <Users
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: row.active ? primaryColor : '#9ca3af' }}
                            />
                            <span className={row.active ? 'font-semibold text-foreground' : 'text-muted-foreground'}>
                                {row.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
