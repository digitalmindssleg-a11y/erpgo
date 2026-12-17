import React, { useEffect, useRef, useState } from 'react';
import {
    Award,
    BadgeCheck,
    Briefcase,
    Building2,
    CalendarCheck,
    CheckCircle2,
    ClipboardCheck,
    FileCheck2,
    Mail,
    MapPin,
    Pause,
    Play,
    RotateCcw,
    Sparkles,
    Star,
    UserCheck,
    UserPlus,
    Wallet,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { hexToRgba } from '../utils';

interface OnboardingFlowStageProps {
    primaryColor: string;
    secondaryColor: string;
    isSolid: boolean;
    isDark: boolean;
    isSectionActive: boolean;
}

type OnboardingPhase = 'job_apply' | 'interview' | 'offer_checklist' | 'hrm_active';

const PHASES: { key: OnboardingPhase; step: string; label: string }[] = [
    { key: 'job_apply', step: '01', label: 'Job & Application' },
    { key: 'interview', step: '02', label: 'Interview & Assessment' },
    { key: 'offer_checklist', step: '03', label: 'Offer & Checklist' },
    { key: 'hrm_active', step: '04', label: 'HRM & Payroll' },
];

export default function OnboardingFlowStage({
    primaryColor,
    secondaryColor,
    isSolid,
    isDark,
    isSectionActive,
}: OnboardingFlowStageProps) {
    const { t } = useTranslation();
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [subTick, setSubTick] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const prevSectionActiveRef = useRef(isSectionActive);
    const hasCompletedRef = useRef(false);

    const activePhase = PHASES[phaseIndex].key;

    useEffect(() => {
        setSubTick(0);
        if (!isSectionActive) {
            setSubTick(2);
            return;
        }
        const t1 = setTimeout(() => setSubTick(1), 750);
        const t2 = setTimeout(() => setSubTick(2), 1500);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, [phaseIndex, isSectionActive]);

    useEffect(() => {
        const wasActive = prevSectionActiveRef.current;
        prevSectionActiveRef.current = isSectionActive;

        if (!wasActive && isSectionActive && hasCompletedRef.current) {
            hasCompletedRef.current = false;
            setPhaseIndex(0);
            setSubTick(0);
            setIsPlaying(true);
        }
    }, [isSectionActive]);

    useEffect(() => {
        if (!isSectionActive || !isPlaying) return;
        const timer = setTimeout(() => {
            if (phaseIndex >= PHASES.length - 1) {
                hasCompletedRef.current = true;
                setIsPlaying(false);
            } else {
                setPhaseIndex((prev) => prev + 1);
            }
        }, 2800);
        return () => clearTimeout(timer);
    }, [phaseIndex, isSectionActive, isPlaying]);

    const handleTogglePlay = () => {
        if (!isPlaying && phaseIndex >= PHASES.length - 1) {
            hasCompletedRef.current = false;
            setPhaseIndex(0);
            setSubTick(0);
            setIsPlaying(true);
            return;
        }
        setIsPlaying((p) => !p);
    };

    const handleReplay = () => {
        hasCompletedRef.current = false;
        setPhaseIndex(0);
        setSubTick(0);
        setIsPlaying(true);
    };

    const passportProgress = ((phaseIndex + 1) / PHASES.length) * 100;
    const isHrmEmployee = activePhase === 'hrm_active';

    return (
        <div className="relative w-full max-w-6xl mx-auto">
            {/* Split-Screen Talent Passport (Left) + Action Stage (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                {/* LEFT: Clickable Candidate -> Employee ID Passport */}
                <div
                    className="lg:col-span-5 rounded-3xl border p-4 sm:p-6 flex flex-col justify-between gap-4 shadow-xl backdrop-blur-xl transition-all duration-500"
                    style={{
                        borderColor: isHrmEmployee ? primaryColor : hexToRgba(primaryColor, 0.28),
                        backgroundColor: isDark ? 'rgba(24, 24, 27, 0.9)' : 'rgba(255, 255, 255, 0.96)',
                    }}
                >
                    <div className="space-y-4">
                        {/* Passport Header Banner */}
                        <div
                            className="rounded-2xl p-4 text-white shadow-lg transition-all duration-500"
                            style={{
                                background: isSolid
                                    ? primaryColor
                                    : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                            }}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold whitespace-nowrap">
                                    {isHrmEmployee ? <BadgeCheck className="w-3 h-3 shrink-0" /> : <Sparkles className="w-3 h-3 shrink-0" />}
                                    {isHrmEmployee ? t('HRM Employee #EMP-094') : t('Recruitment Candidate')}
                                </span>
                                <span className="text-[11px] font-bold opacity-90 whitespace-nowrap">
                                    {activePhase === 'job_apply' && t('Applied')}
                                    {activePhase === 'interview' && t('Shortlisted')}
                                    {activePhase === 'offer_checklist' && t('Onboarding')}
                                    {activePhase === 'hrm_active' && t('Active Staff')}
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/25 border border-white/35 flex items-center justify-center text-sm sm:text-base font-extrabold shrink-0">
                                    SP
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="text-sm sm:text-base font-extrabold truncate">Sophia Patel</h4>
                                    <p className="text-xs opacity-90 truncate">{t('Senior Full-Stack Developer')}</p>
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] opacity-85 mt-0.5">
                                        <span className="flex items-center gap-1 whitespace-nowrap"><MapPin className="w-2.5 h-2.5" /> {t('Remote')}</span>
                                        <span className="hidden sm:inline">•</span>
                                        <span className="flex items-center gap-1 truncate"><Mail className="w-2.5 h-2.5 shrink-0" /> sophia@talent.io</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Lifecycle Progress Bar */}
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs font-bold">
                                <span className="text-muted-foreground">{t('Onboarding Lifecycle')}</span>
                                <span style={{ color: primaryColor }}>{passportProgress}%</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-zinc-800 overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-700 ease-out"
                                    style={{
                                        width: `${passportProgress}%`,
                                        background: isSolid ? primaryColor : `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                                    }}
                                />
                            </div>
                        </div>

                        {/* Clickable Step Navigation Inside Candidate Card */}
                        <div className="space-y-2 pt-1">
                            {[
                                { label: t('Application & Custom Screening'), module: 'Recruitment', done: phaseIndex >= 0 },
                                { label: t('Interview Feedback & Assessment'), module: 'Recruitment', done: phaseIndex >= 1 },
                                { label: t('Offer Accepted & Checklist Done'), module: 'Recruitment', done: phaseIndex >= 2 },
                                { label: t('Employee Profile, Shift & Payroll'), module: 'HRM', done: phaseIndex >= 3 },
                            ].map((item, idx) => {
                                const isCurrent = idx === phaseIndex;
                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => {
                                            hasCompletedRef.current = false;
                                            setPhaseIndex(idx);
                                        }}
                                        className="w-full text-start flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-all duration-300 cursor-pointer hover:shadow-xs"
                                        style={{
                                            borderColor: isCurrent ? primaryColor : isDark ? '#27272a' : '#e5e7eb',
                                            backgroundColor: isCurrent
                                                ? hexToRgba(primaryColor, isDark ? 0.16 : 0.08)
                                                : item.done
                                                ? hexToRgba(primaryColor, isDark ? 0.08 : 0.04)
                                                : isDark
                                                ? 'rgba(39,39,42,0.4)'
                                                : '#f8fafc',
                                            boxShadow: isCurrent ? `0 8px 18px -8px ${hexToRgba(primaryColor, 0.35)}` : undefined,
                                        }}
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <CheckCircle2
                                                className="w-4 h-4 shrink-0"
                                                style={{ color: item.done ? primaryColor : '#9ca3af' }}
                                            />
                                            <span className={`text-xs truncate ${item.done ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>
                                                {item.label}
                                            </span>
                                        </div>
                                        <span
                                            className="px-2 py-0.5 rounded-full text-[9px] font-bold shrink-0 whitespace-nowrap"
                                            style={{ backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }}
                                        >
                                            {item.module}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* RIGHT: Interactive Stage Workspace */}
                <div
                    className="lg:col-span-7 rounded-3xl border p-4 sm:p-6 flex flex-col justify-between shadow-xl backdrop-blur-xl"
                    style={{
                        borderColor: hexToRgba(primaryColor, 0.25),
                        backgroundColor: isDark ? 'rgba(24, 24, 27, 0.9)' : 'rgba(255, 255, 255, 0.96)',
                    }}
                >
                    {/* STAGE 1: Job Posting & Candidate Application */}
                    {activePhase === 'job_apply' && (
                        <div className="space-y-4 animate-in fade-in duration-400">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-200/70 dark:border-zinc-800">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0" style={{ backgroundColor: primaryColor }}>
                                        <Briefcase className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs font-bold truncate" style={{ color: primaryColor }}>{t('Recruitment • Job Postings')}</div>
                                        <h5 className="text-sm sm:text-base font-extrabold text-foreground">{t('Publish Job & Screen Applicants')}</h5>
                                    </div>
                                </div>
                                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0">
                                    {t('Published')}
                                </span>
                            </div>

                            <div className="p-3.5 sm:p-4 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="min-w-0">
                                        <div className="text-sm font-bold text-foreground">{t('Senior Full-Stack Developer')}</div>
                                        <div className="text-xs text-muted-foreground">{t('Full-Time • Engineering • New York / Remote')}</div>
                                    </div>
                                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0" style={{ backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }}>
                                        {subTick === 0 ? '18 ' : subTick === 1 ? '26 ' : '34 '}{t('Applicants')}
                                    </span>
                                </div>

                                <div className="space-y-2 pt-2 border-t border-gray-200/70 dark:border-zinc-800 text-xs">
                                    <div className="font-bold text-foreground">{t('Custom Screening Questions')}</div>
                                    <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800 flex flex-wrap justify-between gap-2">
                                        <span className="text-muted-foreground">{t('Years of Laravel & React experience?')}</span>
                                        <span className="font-bold text-foreground whitespace-nowrap">6 {t('Years')}</span>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800 flex flex-wrap justify-between gap-2">
                                        <span className="text-muted-foreground">{t('Notice period availability?')}</span>
                                        <span className="font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">{t('Immediate')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STAGE 2: Interviews & Candidate Assessments */}
                    {activePhase === 'interview' && (
                        <div className="space-y-4 animate-in fade-in duration-400">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-200/70 dark:border-zinc-800">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0" style={{ backgroundColor: primaryColor }}>
                                        <Award className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs font-bold truncate" style={{ color: primaryColor }}>{t('Recruitment • Interviews & Feedback')}</div>
                                        <h5 className="text-sm sm:text-base font-extrabold text-foreground">{t('Interview Rounds & Assessments')}</h5>
                                    </div>
                                </div>
                                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0" style={{ backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }}>
                                    {t('Score: 94 / 100')}
                                </span>
                            </div>

                            <div className="space-y-3">
                                {[
                                    { round: t('Round 1 • Technical Architecture'), interviewer: 'John Smith (Tech Lead)', rating: '4.9 / 5.0', status: t('Passed') },
                                    { round: t('Round 2 • System Design & Culture'), interviewer: 'Sarah Lee (VP Eng)', rating: '4.8 / 5.0', status: subTick >= 1 ? t('Recommended') : t('Evaluating...') },
                                ].map((r, i) => (
                                    <div key={i} className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 flex flex-wrap items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <div className="text-xs font-bold text-foreground">{r.round}</div>
                                            <div className="text-[11px] text-muted-foreground mt-0.5">{t('Interviewer')}: {r.interviewer}</div>
                                        </div>
                                        <div className="text-end shrink-0">
                                            <div className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-500">
                                                <Star className="w-3.5 h-3.5 fill-amber-500" />
                                                {r.rating}
                                            </div>
                                            <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{r.status}</div>
                                        </div>
                                    </div>
                                ))}

                                <div className="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-2" style={{ borderColor: hexToRgba(primaryColor, 0.3), backgroundColor: hexToRgba(primaryColor, 0.06) }}>
                                    <span className="text-xs font-bold text-foreground">{t('Candidate Assessment Result')}</span>
                                    <span className="px-3 py-1 rounded-full text-xs font-bold text-white whitespace-nowrap" style={{ backgroundColor: primaryColor }}>
                                        {t('Approved for Offer')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STAGE 3: Offer Letter, Onboarding Checklist & Convert to Employee */}
                    {activePhase === 'offer_checklist' && (
                        <div className="space-y-4 animate-in fade-in duration-400">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-200/70 dark:border-zinc-800">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0" style={{ backgroundColor: primaryColor }}>
                                        <ClipboardCheck className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs font-bold truncate" style={{ color: primaryColor }}>{t('Recruitment • Offers & Onboarding')}</div>
                                        <h5 className="text-sm sm:text-base font-extrabold text-foreground">{t('Offer Acceptance & Onboarding Checklist')}</h5>
                                    </div>
                                </div>
                                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0">
                                    #OFF-2026-042
                                </span>
                            </div>

                            <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 flex flex-wrap items-center justify-between gap-2">
                                <div className="min-w-0">
                                    <div className="text-xs font-bold text-foreground">{t('Digital Offer Letter • $95,000 / yr')}</div>
                                    <div className="text-[11px] text-muted-foreground">{t('Signed & accepted by Sophia Patel')}</div>
                                </div>
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0">
                                    <FileCheck2 className="w-3.5 h-3.5" />
                                    {t('Accepted')}
                                </span>
                            </div>

                            <div className="space-y-2">
                                {[
                                    t('Signed NDA & Employment Contract'),
                                    t('Tax & Identity Documents Verified'),
                                    t('Laptop & Workspace Access Provisioned'),
                                ].map((task, idx) => {
                                    const checked = idx <= subTick;
                                    return (
                                        <div key={task} className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-gray-200/70 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs">
                                            <span className="flex items-center gap-2 font-semibold text-foreground min-w-0">
                                                <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: checked ? primaryColor : '#9ca3af' }} />
                                                <span className="truncate">{task}</span>
                                            </span>
                                            <span className="text-[10px] font-bold whitespace-nowrap shrink-0" style={{ color: checked ? primaryColor : '#9ca3af' }}>
                                                {checked ? t('Done') : t('Pending')}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                <span className="text-xs text-muted-foreground">{t('Ready to transition to HRM')}</span>
                                <span
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-md whitespace-nowrap"
                                    style={{ backgroundColor: primaryColor }}
                                >
                                    <UserPlus className="w-3.5 h-3.5" />
                                    {subTick >= 2 ? t('Converted to Employee!') : t('Convert to Employee')}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* STAGE 4: Active in HRM (Branch, Department, Shift, Attendance, Leave & Payroll) */}
                    {activePhase === 'hrm_active' && (
                        <div className="space-y-4 animate-in fade-in duration-400">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-200/70 dark:border-zinc-800">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0" style={{ backgroundColor: primaryColor }}>
                                        <UserCheck className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs font-bold truncate" style={{ color: primaryColor }}>{t('HRM • Active Employee Workspace')}</div>
                                        <h5 className="text-sm sm:text-base font-extrabold text-foreground">{t('Employee Profile, Attendance & Payroll')}</h5>
                                    </div>
                                </div>
                                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0">
                                    #EMP-094
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 space-y-1">
                                    <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                                        <Building2 className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                                        {t('Branch & Department')}
                                    </div>
                                    <div className="text-xs font-extrabold text-foreground">{t('HQ Branch • Engineering')}</div>
                                    <div className="text-[11px] text-muted-foreground">{t('Designation: Senior Developer')}</div>
                                </div>

                                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 space-y-1">
                                    <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                                        <CalendarCheck className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                                        {t('Shift & Attendance')}
                                    </div>
                                    <div className="text-xs font-extrabold text-foreground">{t('Day Shift (9:00 AM – 6:00 PM)')}</div>
                                    <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">{t('Clocked In • Leave Balance: 18 Days')}</div>
                                </div>
                            </div>

                            <div className="p-3.5 sm:p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3" style={{ borderColor: primaryColor, backgroundColor: hexToRgba(primaryColor, isDark ? 0.12 : 0.06) }}>
                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0" style={{ backgroundColor: primaryColor }}>
                                        <Wallet className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs font-extrabold text-foreground">{t('Set Salary & Monthly Payslip Ready')}</div>
                                        <div className="text-[11px] text-muted-foreground">{t('Basic Salary, Allowances & Attendance synced to HRM Payroll')}</div>
                                    </div>
                                </div>
                                <span className="px-3 py-1 rounded-full text-xs font-bold text-white whitespace-nowrap shrink-0" style={{ backgroundColor: primaryColor }}>
                                    {t('Payroll Active')}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Preview Tab Footer with Play/Pause, Replay & Step Status */}
                    <div className="pt-4 mt-4 border-t border-gray-200/70 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleTogglePlay}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                    isDark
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
                                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                    isDark
                                        ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <RotateCcw className="w-3 h-3" />
                                <span>{t('Replay')}</span>
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">
                                {phaseIndex < 3 ? t('Recruitment') : t('HRM')}
                            </span>
                            <span className="font-bold whitespace-nowrap" style={{ color: primaryColor }}>
                                {t('Step')} {PHASES[phaseIndex].step} / 04
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
