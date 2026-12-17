import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    Activity,
    Bug,
    Calendar,
    CheckCircle2,
    Clock,
    DollarSign,
    Flag,
    FolderKanban,
    Paperclip,
    Pause,
    Play,
    RotateCcw,
    Users,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { hexToRgba } from '../utils';

interface ProjectsFlowStageProps {
    primaryColor: string;
    secondaryColor: string;
    isSolid: boolean;
    isDark: boolean;
    isSectionActive: boolean;
}

type ProjectPhase = 'team' | 'milestones' | 'task_kanban' | 'bug_kanban' | 'report';

const PHASES: { key: ProjectPhase; step: string; title: string; subtitle: string }[] = [
    { key: 'team', step: '01', title: 'Team & Clients', subtitle: 'Assign members & clients' },
    { key: 'milestones', step: '02', title: 'Milestones', subtitle: 'Plan cost, dates & progress' },
    { key: 'task_kanban', step: '03', title: 'Task Kanban', subtitle: 'Todo, In Progress, Review, Done' },
    { key: 'bug_kanban', step: '04', title: 'Bug Tracking', subtitle: 'Unconfirmed to Verified' },
    { key: 'report', step: '05', title: 'Project Report', subtitle: 'Charts, users & milestones' },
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

export default function ProjectsFlowStage({
    primaryColor,
    secondaryColor,
    isSolid,
    isDark,
    isSectionActive,
}: ProjectsFlowStageProps) {
    const { t } = useTranslation();
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [subTick, setSubTick] = useState(0);
    const [isClicking, setIsClicking] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [reportLoaded, setReportLoaded] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number } | null>(null);
    const prevSectionActiveRef = useRef(isSectionActive);
    const hasCompletedRef = useRef(false);

    const windowBodyRef = useRef<HTMLDivElement | null>(null);
    const teamTabRef = useRef<HTMLSpanElement | null>(null);
    const milestonesTabRef = useRef<HTMLSpanElement | null>(null);
    const taskReviewCardRef = useRef<HTMLDivElement | null>(null);
    const taskDoneColRef = useRef<HTMLDivElement | null>(null);
    const bugInProgressCardRef = useRef<HTMLDivElement | null>(null);
    const bugResolvedColRef = useRef<HTMLDivElement | null>(null);

    const activePhase = PHASES[phaseIndex].key;

    const updateCursorTarget = useCallback(() => {
        const container = windowBodyRef.current;
        if (!container) return;

        let targetEl: HTMLElement | null = null;
        if (activePhase === 'team') {
            targetEl = subTick === 0 ? teamTabRef.current : milestonesTabRef.current;
        } else if (activePhase === 'task_kanban') {
            targetEl = subTick === 0 ? taskReviewCardRef.current : taskDoneColRef.current;
        } else if (activePhase === 'bug_kanban') {
            targetEl = subTick === 0 ? bugInProgressCardRef.current : bugResolvedColRef.current;
        }

        if (!targetEl) {
            setCursorCoords(null);
            return;
        }
        const coords = getLocalOffset(targetEl, container);
        if (coords) setCursorCoords(coords);
    }, [activePhase, subTick]);

    useEffect(() => {
        const raf = requestAnimationFrame(updateCursorTarget);
        const timer = setTimeout(updateCursorTarget, 80);
        window.addEventListener('resize', updateCursorTarget);
        return () => {
            cancelAnimationFrame(raf);
            clearTimeout(timer);
            window.removeEventListener('resize', updateCursorTarget);
        };
    }, [updateCursorTarget]);

    // Sub-step animations per phase (runs whenever entering a phase, even if auto-advance is paused/stopped)
    useEffect(() => {
        setSubTick(0);
        setIsClicking(false);
        setIsDragging(false);
        setReportLoaded(false);

        if (activePhase === 'report') {
            const loadTimer = setTimeout(() => setReportLoaded(true), 120);
            return () => clearTimeout(loadTimer);
        }

        if (activePhase === 'team') {
            if (!isSectionActive) {
                setSubTick(1);
                return;
            }
            const moveTimer = setTimeout(() => setSubTick(1), 750);
            const clickTimer = setTimeout(() => setIsClicking(true), 1650);
            return () => {
                clearTimeout(moveTimer);
                clearTimeout(clickTimer);
            };
        }

        if (activePhase === 'milestones') {
            const msTimer = setTimeout(() => setSubTick(1), 850);
            return () => clearTimeout(msTimer);
        }

        if (activePhase === 'task_kanban' || activePhase === 'bug_kanban') {
            if (!isSectionActive) {
                setSubTick(1);
                return;
            }
            const grabTimer = setTimeout(() => setIsDragging(true), 550);
            const dragTimer = setTimeout(() => setSubTick(1), 1100);
            const dropTimer = setTimeout(() => setIsDragging(false), 1950);
            return () => {
                clearTimeout(grabTimer);
                clearTimeout(dragTimer);
                clearTimeout(dropTimer);
            };
        }
    }, [activePhase, phaseIndex, isSectionActive]);

    // Restart from step 1 when returning to this section after completing all steps
    useEffect(() => {
        const wasActive = prevSectionActiveRef.current;
        prevSectionActiveRef.current = isSectionActive;

        if (!wasActive && isSectionActive && hasCompletedRef.current) {
            hasCompletedRef.current = false;
            setPhaseIndex(0);
            setSubTick(0);
            setIsClicking(false);
            setIsDragging(false);
            setIsPlaying(true);
        }
    }, [isSectionActive]);

    // Auto-advance through all 5 phases and stop on Report
    useEffect(() => {
        if (!isSectionActive || !isPlaying) return;
        const delay = activePhase === 'team' ? 2400 : 2800;
        const timer = setTimeout(() => {
            if (phaseIndex >= PHASES.length - 1) {
                hasCompletedRef.current = true;
                setIsPlaying(false);
            } else {
                setPhaseIndex((prev) => prev + 1);
            }
        }, delay);
        return () => clearTimeout(timer);
    }, [phaseIndex, activePhase, isSectionActive, isPlaying]);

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

    const renderProjectOverviewHeader = (activeTab: 'team' | 'milestones') => (
        <div className="space-y-4">

            {/* Project Progress Bar */}
            <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-2">
                <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground">{t('Project Progress')}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                            {t('Ongoing')}
                        </span>
                    </div>
                    <span className="font-bold" style={{ color: primaryColor }}>
                        {activeTab === 'team' ? '20%' : '35%'}
                    </span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-zinc-800 overflow-hidden">
                    <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                            width: activeTab === 'team' ? '20%' : '35%',
                            backgroundColor: primaryColor,
                        }}
                    />
                </div>
            </div>

            {/* Sub-Tabs Strip (Overview | Team | Milestones | Attachments | Activity) */}
            <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/60 text-xs">
                {[
                    { key: 'overview', label: t('Overview'), icon: FolderKanban },
                    { key: 'team', label: t('Team'), icon: Users, refObj: teamTabRef },
                    { key: 'milestones', label: t('Milestones'), icon: Flag, refObj: milestonesTabRef },
                    { key: 'attachments', label: t('Attachments'), icon: Paperclip },
                    { key: 'activity', label: t('Activity'), icon: Activity },
                ].map((tab) => {
                    const TabIcon = tab.icon;
                    const isTabActive = tab.key === activeTab;
                    return (
                        <span
                            key={tab.key}
                            ref={tab.refObj}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all"
                            style={
                                isTabActive
                                    ? {
                                          backgroundColor: hexToRgba(primaryColor, 0.14),
                                          color: primaryColor,
                                      }
                                    : { color: isDark ? '#a1a1aa' : '#64748b' }
                            }
                        >
                            <TabIcon className="w-3.5 h-3.5" />
                            <span>{tab.label}</span>
                        </span>
                    );
                })}
            </div>
        </div>
    );

    return (
        <div className="relative w-full max-w-6xl mx-auto space-y-5 pb-8">
            <style>{`
                @keyframes proj-click-ripple {
                    0% { transform: scale(0.35); opacity: 0.95; }
                    100% { transform: scale(2.3); opacity: 0; }
                }
            `}</style>

            {/* 5-Step Flow Header + Playback Controls */}
            <div className="flex flex-col gap-3">
                <div className="flex items-center justify-end gap-2">
                    <button
                        type="button"
                        onClick={handleTogglePlay}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            isDark
                                ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{isPlaying ? t('Pause') : t('Play')}</span>
                    </button>
                    <button
                        type="button"
                        onClick={handleReplay}
                        aria-label={t('Replay')}
                        className={`inline-flex items-center justify-center rounded-full border p-1.5 transition-colors cursor-pointer ${
                            isDark
                                ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {PHASES.map((phase, idx) => {
                        const isActive = idx === phaseIndex;
                        const isDone = idx < phaseIndex;
                        return (
                            <button
                                key={phase.key}
                                type="button"
                                onClick={() => {
                                    hasCompletedRef.current = false;
                                    setPhaseIndex(idx);
                                    setSubTick(0);
                                    setIsClicking(false);
                                    setIsDragging(false);
                                }}
                                className="relative flex items-start gap-2.5 p-3 rounded-2xl border text-start transition-all duration-300 cursor-pointer"
                                style={
                                    isActive
                                        ? {
                                              borderColor: primaryColor,
                                              backgroundColor: isDark ? 'rgba(24,24,27,0.95)' : '#ffffff',
                                              boxShadow: `0 12px 26px -10px ${hexToRgba(primaryColor, 0.35)}`,
                                          }
                                        : isDone
                                        ? {
                                              borderColor: hexToRgba(primaryColor, 0.35),
                                              backgroundColor: hexToRgba(primaryColor, isDark ? 0.1 : 0.05),
                                          }
                                        : {
                                              borderColor: isDark ? '#27272a' : '#e5e7eb',
                                              backgroundColor: isDark ? 'rgba(24,24,27,0.6)' : 'rgba(255,255,255,0.8)',
                                          }
                                }
                            >
                                <span
                                    className="w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-extrabold shrink-0"
                                    style={
                                        isActive || isDone
                                            ? { backgroundColor: primaryColor, color: '#ffffff' }
                                            : { backgroundColor: hexToRgba(primaryColor, 0.12), color: primaryColor }
                                    }
                                >
                                    {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : phase.step}
                                </span>
                                <div className="min-w-0">
                                    <div className="text-xs font-bold text-foreground truncate">{t(phase.title)}</div>
                                    <div className="text-[10px] text-muted-foreground leading-snug mt-0.5 truncate">{t(phase.subtitle)}</div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Project Preview Window */}
            <div
                className="rounded-3xl border overflow-hidden backdrop-blur-xl transition-all duration-500 min-h-[420px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col"
                style={{
                    borderColor: hexToRgba(primaryColor, 0.32),
                    backgroundColor: isDark ? 'rgba(24, 24, 27, 0.92)' : 'rgba(255, 255, 255, 0.97)',
                    boxShadow: isDark
                        ? '0 18px 40px -16px rgba(0, 0, 0, 0.55)'
                        : `0 18px 40px -16px ${hexToRgba(primaryColor, 0.16)}`,
                }}
            >
                {/* Project Window Top Bar */}
                <div className="px-5 sm:px-6 py-4 border-b border-gray-200/70 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-gray-50/70 dark:bg-zinc-900/70">
                    <div>
                        <h4 className="text-base sm:text-lg font-extrabold text-foreground mt-0.5">
                            {activePhase === 'task_kanban' && t('Blockchain Payment Gateway - Task Kanban')}
                            {activePhase === 'bug_kanban' && t('Blockchain Payment Gateway - Bug')}
                            {activePhase === 'report' && t('Project Report: Blockchain Payment Gateway')}
                            {(activePhase === 'team' || activePhase === 'milestones') && t('Blockchain Payment Gateway')}
                        </h4>
                    </div>

                    <span
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{
                            backgroundColor: hexToRgba(primaryColor, 0.14),
                            color: primaryColor,
                        }}
                    >
                        {t('Step')} {PHASES[phaseIndex].step} / 05 · {t(PHASES[phaseIndex].title)}
                    </span>
                </div>

                {/* Window Body with Animated Cursor */}
                <div ref={windowBodyRef} className="relative p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    {/* Animated Pointer / Grabbing Drag Cursor */}
                    {cursorCoords && (activePhase === 'team' || activePhase === 'task_kanban' || activePhase === 'bug_kanban') && (
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute z-40 transition-all duration-700 ease-in-out"
                            style={{
                                top: `${cursorCoords.y}px`,
                                left: `${cursorCoords.x}px`,
                                transform: `translate(-10px, -10px) scale(${isClicking || isDragging ? 0.92 : 1})`,
                            }}
                        >
                            {isClicking && (
                                <span
                                    key={`proj-ripple-${activePhase}-${subTick}`}
                                    className="absolute -top-2 -left-2 h-7 w-7 rounded-full border-2"
                                    style={{
                                        borderColor: primaryColor,
                                        animation: 'proj-click-ripple 0.7s ease-out forwards',
                                    }}
                                />
                            )}

                            {/* Floating Dragged Card Ghost during active Kanban / Bug drag */}
                            {isDragging && subTick === 1 && (activePhase === 'task_kanban' || activePhase === 'bug_kanban') && (
                                <div
                                    className="absolute top-3 start-3 w-48 p-2.5 rounded-xl bg-white/95 dark:bg-zinc-900/95 border-2 shadow-2xl rotate-2 backdrop-blur-sm"
                                    style={{ borderColor: primaryColor }}
                                >
                                    <div className="text-[11px] font-bold text-foreground truncate">
                                        {activePhase === 'task_kanban' ? t('Core API Development') : t('Incorrect Wallet Balance')}
                                    </div>
                                    <div className="text-[9px] font-semibold mt-0.5" style={{ color: primaryColor }}>
                                        {activePhase === 'task_kanban' ? t('Review → Done') : t('In Progress → Resolved')}
                                    </div>
                                </div>
                            )}

                            {activePhase === 'task_kanban' || activePhase === 'bug_kanban' ? (
                                /* Grabbing / Open Hand Drag Cursor */
                                isDragging ? (
                                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]">
                                        <path
                                            d="M8.5 11V7.5C8.5 6.67 9.17 6 10 6C10.83 6 11.5 6.67 11.5 7.5V10.5M11.5 10.5V6.5C11.5 5.67 12.17 5 13 5C13.83 5 14.5 5.67 14.5 6.5V10.5M14.5 10.5V7.5C14.5 6.67 15.17 6 16 6C16.83 6 17.5 6.67 17.5 7.5V11.5M17.5 11.5V9.5C17.5 8.67 18.17 8 19 8C19.83 8 20.5 8.67 20.5 9.5V14.5C20.5 18.09 17.59 21 14 21H12C9.79 21 7.77 19.86 6.62 17.97L4.72 14.84C4.24 14.05 4.49 13.02 5.28 12.54C6.02 12.09 6.98 12.28 7.49 12.98L8.5 14.33V11Z"
                                            fill="#ffffff"
                                            stroke="#0f172a"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                ) : (
                                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]">
                                        <path
                                            d="M18 11V6C18 5.17 17.33 4.5 16.5 4.5C15.67 4.5 15 5.17 15 6V10M15 10V4C15 3.17 14.33 2.5 13.5 2.5C12.67 2.5 12 3.17 12 4V10M12 10V4.5C12 3.67 11.33 3 10.5 3C9.67 3 9 3.67 9 4.5V11M9 11V8C9 7.17 8.33 6.5 7.5 6.5C6.67 6.5 6 7.17 6 8V14.5C6 18.09 8.91 21 12.5 21H14C17.31 21 20 18.31 20 15V11C20 10.17 19.33 9.5 18.5 9.5C17.67 9.5 17 10.17 17 11"
                                            fill="#ffffff"
                                            stroke="#0f172a"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                )
                            ) : (
                                /* Standard Pointer Cursor for Tab Click */
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]">
                                    <path
                                        d="M5 3L19 11.5L12.5 13.5L9.5 20L5 3Z"
                                        fill="#ffffff"
                                        stroke="#0f172a"
                                        strokeWidth="1.8"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            )}
                        </div>
                    )}

                    {/* PHASE 1: Team Members & Clients */}
                    {activePhase === 'team' && (
                        <div className="space-y-5 animate-in fade-in duration-400">
                            {renderProjectOverviewHeader('team')}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="rounded-2xl border border-gray-200/80 dark:border-zinc-800 p-4 space-y-2.5 bg-gray-50/40 dark:bg-zinc-900/40">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                                            <Users className="w-4 h-4" style={{ color: primaryColor }} />
                                            {t('Team Members')}
                                        </span>
                                        <span className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: primaryColor }}>+</span>
                                    </div>
                                    {[
                                        { name: 'John Smith', email: 'john.smith@company.com', initials: 'JS' },
                                        { name: 'Michael Brown', email: 'michael.brown@company.com', initials: 'MB' },
                                        { name: 'David Wilson', email: 'david.wilson@company.com', initials: 'DW' },
                                        { name: 'Robert Taylor', email: 'robert.taylor@company.com', initials: 'RT' },
                                    ].map((m) => (
                                        <div key={m.email} className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800">
                                            <span className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0" style={{ backgroundColor: primaryColor }}>
                                                {m.initials}
                                            </span>
                                            <div className="min-w-0">
                                                <div className="text-xs font-bold text-foreground truncate">{m.name}</div>
                                                <div className="text-[10px] text-muted-foreground truncate">{m.email}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="rounded-2xl border border-gray-200/80 dark:border-zinc-800 p-4 space-y-2.5 bg-gray-50/40 dark:bg-zinc-900/40">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                                            <Users className="w-4 h-4" style={{ color: primaryColor }} />
                                            {t('Clients')}
                                        </span>
                                        <span className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: primaryColor }}>+</span>
                                    </div>
                                    {[
                                        { name: 'Sarah Johnson', email: 'sarah.johnson@client.com', initials: 'SJ' },
                                        { name: 'Emily Davis', email: 'emily.davis@client.com', initials: 'ED' },
                                        { name: 'Lisa Anderson', email: 'lisa.anderson@client.com', initials: 'LA' },
                                        { name: 'Maria Rodriguez', email: 'maria.rodriguez@client.com', initials: 'MR' },
                                    ].map((c) => (
                                        <div key={c.email} className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-gray-200/70 dark:border-zinc-800">
                                            <span className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0" style={{ backgroundColor: secondaryColor }}>
                                                {c.initials}
                                            </span>
                                            <div className="min-w-0">
                                                <div className="text-xs font-bold text-foreground truncate">{c.name}</div>
                                                <div className="text-[10px] text-muted-foreground truncate">{c.email}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PHASE 2: Milestones Table */}
                    {activePhase === 'milestones' && (
                        <div className="space-y-5 animate-in fade-in duration-400">
                            {renderProjectOverviewHeader('milestones')}

                            <div className="rounded-2xl border border-gray-200/80 dark:border-zinc-800 overflow-hidden">
                                <div className="px-4 py-3 bg-gray-50 dark:bg-zinc-900/80 flex items-center justify-between border-b border-gray-200/70 dark:border-zinc-800">
                                    <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                                        <Flag className="w-4 h-4" style={{ color: primaryColor }} />
                                        {t('Milestones')}
                                    </span>
                                    <span className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: primaryColor }}>+</span>
                                </div>
                                <div className="divide-y divide-gray-100 dark:divide-zinc-800 text-xs">
                                    {[
                                        { title: 'Project Initiation & Planning', cost: '$8,500.00', dates: '2026-01-07 → 2026-12-31', status: t('Complete'), pct: 100 },
                                        { title: 'System Architecture Design', cost: '$15,000.00', dates: '2026-01-24 → 2026-11-30', status: subTick === 1 ? t('Complete') : t('Incomplete'), pct: subTick === 1 ? 100 : 40 },
                                        { title: 'Backend Development Phase 1', cost: '$25,000.00', dates: '2026-02-09 → 2026-11-19', status: t('Incomplete'), pct: 15 },
                                        { title: 'User Training & Documentation', cost: '$9,000.00', dates: '2026-02-25 → 2026-11-25', status: t('Incomplete'), pct: 0 },
                                        { title: 'Production Deployment', cost: '$8,000.00', dates: '2026-03-13 → 2026-11-29', status: t('Incomplete'), pct: 0 },
                                    ].map((row) => {
                                        const isComplete = row.pct === 100;
                                        return (
                                            <div key={row.title} className="flex flex-col gap-2 md:grid md:grid-cols-12 md:items-center px-4 py-3 bg-white dark:bg-zinc-950">
                                                <div className="md:col-span-4 font-semibold text-foreground truncate">{row.title}</div>
                                                <div className="flex items-center justify-between gap-2 md:contents">
                                                    <div className="md:col-span-2 font-bold text-foreground whitespace-nowrap">{row.cost}</div>
                                                    <div className="hidden md:block md:col-span-2 text-[10px] text-muted-foreground truncate">{row.dates}</div>
                                                    <div className="md:col-span-2">
                                                        <span
                                                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                                                                isComplete
                                                                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                                                    : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                                                            }`}
                                                        >
                                                            {row.status}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="w-full md:col-span-2 flex items-center gap-2">
                                                    <div className="flex-1 h-1.5 rounded-full bg-gray-200 dark:bg-zinc-800 overflow-hidden">
                                                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${row.pct}%`, backgroundColor: primaryColor }} />
                                                    </div>
                                                    <span className="text-[10px] font-bold text-muted-foreground shrink-0">{row.pct}%</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PHASE 3: 4-Column Task Kanban with Drag & Drop Cursor */}
                    {activePhase === 'task_kanban' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 flex-1 animate-in fade-in duration-400">
                            {[
                                {
                                    stage: t('Todo'),
                                    dot: '#3b82f6',
                                    cards: [
                                        { title: 'Technical Architecture Planning', priority: t('High'), milestone: 'System Architecture Design', date: '2026-01-25 - 2026-01-31' },
                                        { title: 'Integration Specifications', priority: t('Medium'), milestone: 'System Architecture Design', date: '2026-01-29 - 2026-01-31' },
                                        { title: 'Environment Setup', priority: t('High'), milestone: 'Production Deployment', date: '2026-03-14 - 2026-03-18' },
                                    ],
                                },
                                {
                                    stage: t('In Progress'),
                                    dot: '#64748b',
                                    cards: [
                                        { title: 'API Design', priority: t('Medium'), milestone: 'System Architecture Design', date: '2026-01-27 - 2026-01-30' },
                                        { title: 'Technical Documentation', priority: t('Low'), milestone: 'User Training & Documentation', date: '2026-02-26 - 2026-03-01' },
                                        { title: 'Monitoring Setup', priority: t('Medium'), milestone: 'Production Deployment', date: '2026-03-21 - 2026-03-25' },
                                    ],
                                },
                                {
                                    stage: t('Review'),
                                    dot: '#06b6d4',
                                    cards:
                                        subTick === 0
                                            ? [
                                                  { title: 'Core API Development', priority: t('High'), milestone: 'Backend Development Phase 1', date: '2026-02-10 - 2026-02-20', isDragSource: true },
                                                  { title: 'Deployment Pipeline', priority: t('High'), milestone: 'Production Deployment', date: '2026-03-17 - 2026-03-24' },
                                              ]
                                            : [{ title: 'Deployment Pipeline', priority: t('High'), milestone: 'Production Deployment', date: '2026-03-17 - 2026-03-24' }],
                                },
                                {
                                    stage: t('Done'),
                                    dot: '#10b981',
                                    isDropTarget: true,
                                    cards: [
                                        ...(subTick === 1
                                            ? [{ title: 'Core API Development', priority: t('High'), milestone: 'Backend Development Phase 1', date: '2026-02-10 - 2026-02-20', isDropped: true }]
                                            : []),
                                        { title: 'Stakeholder Identification', priority: t('High'), milestone: 'Project Initiation & Planning', date: '2026-01-09 - 2026-01-14' },
                                        { title: 'Resource Planning', priority: t('Medium'), milestone: 'Project Initiation & Planning', date: '2026-01-11 - 2026-01-14' },
                                        { title: 'Risk Assessment', priority: t('Medium'), milestone: 'Project Initiation & Planning', date: '2026-01-13 - 2026-01-15' },
                                    ],
                                },
                            ].map((col) => (
                                <div key={col.stage} className="rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/50 p-3 space-y-2.5">
                                    <div className="flex items-center justify-between text-xs font-bold text-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: col.dot }} />
                                            <span>{col.stage}</span>
                                            <span className="px-1.5 py-0.5 rounded bg-white dark:bg-zinc-800 text-[10px] text-muted-foreground">
                                                {col.cards.length}
                                            </span>
                                        </span>
                                        <span className="text-muted-foreground">+</span>
                                    </div>

                                    <div className="space-y-2">
                                        {col.cards.map((card: any) => (
                                            <div
                                                key={card.title}
                                                ref={card.isDragSource ? taskReviewCardRef : card.isDropped ? taskDoneColRef : undefined}
                                                className={`p-3 rounded-xl bg-white dark:bg-zinc-950 border space-y-2 transition-all duration-500 ${
                                                    card.isDragSource && isDragging ? 'scale-[1.03] shadow-lg' : ''
                                                }`}
                                                style={{
                                                    borderColor: card.isDragSource || card.isDropped ? primaryColor : isDark ? '#27272a' : '#e5e7eb',
                                                }}
                                            >
                                                <div className="text-xs font-bold text-foreground leading-snug">{card.title}</div>
                                                <div className="flex flex-wrap gap-1">
                                                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400">
                                                        {card.priority}
                                                    </span>
                                                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 truncate max-w-full">
                                                        {card.milestone}
                                                    </span>
                                                </div>
                                                <div className="text-[9px] text-muted-foreground flex items-center gap-1">
                                                    <Calendar className="w-2.5 h-2.5" />
                                                    <span>{card.date}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* PHASE 4: 5-Column Bug Kanban with Drag & Drop Cursor */}
                    {activePhase === 'bug_kanban' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 flex-1 animate-in fade-in duration-400">
                            {[
                                {
                                    stage: t('Unconfirmed'),
                                    dot: '#3b82f6',
                                    bugs: [
                                        { title: 'Duplicate Payment Request Generated', priority: t('High'), desc: 'Clicking Pay Now multiple times creates duplicate requests.' },
                                        { title: 'Invalid Wallet Address Accepted', priority: t('High'), desc: 'Payment form allows invalid wallet format.' },
                                    ],
                                },
                                {
                                    stage: t('Confirmed'),
                                    dot: '#8b5cf6',
                                    bugs: [
                                        { title: 'Transaction Status Not Updating', priority: t('High'), desc: 'Status remains pending after confirmation.' },
                                        { title: 'Currency Conversion Incorrect', priority: t('Medium'), desc: 'Converted amount uses outdated exchange rate.' },
                                    ],
                                },
                                {
                                    stage: t('In Progress'),
                                    dot: '#06b6d4',
                                    bugs: [
                                        ...(subTick === 0
                                            ? [{ title: 'Incorrect Wallet Balance', priority: t('Medium'), desc: 'Balance update delayed after transaction.', isDragSource: true }]
                                            : []),
                                        { title: 'QR Code Not Loading', priority: t('Medium'), desc: 'Payment QR code intermittently fails.' },
                                    ],
                                },
                                {
                                    stage: t('Resolved'),
                                    dot: '#10b981',
                                    bugs: [
                                        ...(subTick === 1
                                            ? [{ title: 'Incorrect Wallet Balance', priority: t('Medium'), desc: 'Fixed real-time balance sync.', isDropped: true }]
                                            : []),
                                        { title: 'Webhook Not Processing', priority: t('High'), desc: 'Confirmation webhooks now processed.' },
                                    ],
                                },
                                {
                                    stage: t('Verified'),
                                    dot: '#334155',
                                    bugs: [
                                        { title: 'Network Fee Display Incorrect', priority: t('Low'), desc: 'Fee matches actual network charge.' },
                                        { title: 'Failed Transactions Marked Paid', priority: t('High'), desc: 'Verified error handling on failed tx.' },
                                    ],
                                },
                            ].map((col) => (
                                <div key={col.stage} className="rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/50 p-2.5 space-y-2.5">
                                    <div className="flex items-center justify-between text-[11px] font-bold text-foreground">
                                        <span className="flex items-center gap-1.5 truncate">
                                            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: col.dot }} />
                                            <span className="truncate">{col.stage}</span>
                                        </span>
                                        <span className="px-1.5 py-0.5 rounded bg-white dark:bg-zinc-800 text-[9px] text-muted-foreground">
                                            {col.bugs.length}
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        {col.bugs.map((bug: any) => (
                                            <div
                                                key={bug.title}
                                                ref={bug.isDragSource ? bugInProgressCardRef : bug.isDropped ? bugResolvedColRef : undefined}
                                                className={`p-2.5 rounded-xl bg-white dark:bg-zinc-950 border space-y-1.5 transition-all duration-500 ${
                                                    bug.isDragSource && isDragging ? 'scale-[1.03] shadow-lg' : ''
                                                }`}
                                                style={{
                                                    borderColor: bug.isDragSource || bug.isDropped ? primaryColor : isDark ? '#27272a' : '#e5e7eb',
                                                }}
                                            >
                                                <div className="text-[11px] font-bold text-foreground leading-snug">{bug.title}</div>
                                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400">
                                                    <Bug className="w-2.5 h-2.5" />
                                                    {bug.priority}
                                                </span>
                                                <p className="text-[10px] text-muted-foreground line-clamp-2">{bug.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* PHASE 5: Project Report with On-Load Animated Charts & Progress Bar */}
                    {activePhase === 'report' && (
                        <div className="space-y-4 animate-in fade-in duration-400">
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50">
                                    <div className="text-[11px] font-semibold text-muted-foreground">{t('Project')}</div>
                                    <div className="text-xs font-extrabold text-foreground mt-1 truncate">Blockchain Payment Gateway</div>
                                    <div className="text-sm font-extrabold mt-1" style={{ color: primaryColor }}>$80,000.00</div>
                                </div>
                                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50">
                                    <div className="text-[11px] font-semibold text-muted-foreground">{t('Timeline')}</div>
                                    <div className="text-xs font-bold text-foreground mt-1">2026-01-09</div>
                                    <div className="text-xs font-bold text-rose-500 mt-0.5">2026-04-19</div>
                                </div>
                                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50">
                                    <div className="flex justify-between text-[11px] font-semibold text-muted-foreground">
                                        <span>{t('Tasks')}</span>
                                        <span className="font-extrabold text-foreground">11</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 mt-2 text-center">
                                        <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                                            4 {t('Done')}
                                        </div>
                                        <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold">
                                            7 {t('Active')}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50">
                                    <div className="flex justify-between text-[11px] font-semibold text-muted-foreground">
                                        <span>{t('Completion Rate')}</span>
                                        <span className="font-extrabold" style={{ color: primaryColor }}>36%</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-gray-200 dark:bg-zinc-800 overflow-hidden mt-2.5">
                                        <div
                                            className="h-full rounded-full transition-all duration-1000 ease-out"
                                            style={{ width: reportLoaded ? '36%' : '0%', backgroundColor: primaryColor }}
                                        />
                                    </div>
                                    <div className="text-[10px] text-muted-foreground mt-1.5">8 {t('Members')}</div>
                                </div>
                            </div>

                            {/* Charts Row with On-Load Animations */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center justify-between gap-4">
                                    <div className="space-y-2">
                                        <div className="text-xs font-bold text-foreground">{t('Task Status Distribution')}</div>
                                        <div className="space-y-1 text-[11px]">
                                            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> {t('Done')}: <strong>4</strong></div>
                                            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> {t('Todo')}: <strong>3</strong></div>
                                            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-slate-600" /> {t('In Progress')}: <strong>3</strong></div>
                                            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> {t('Review')}: <strong>1</strong></div>
                                        </div>
                                    </div>
                                    <div
                                        className={`w-28 h-28 rounded-full shrink-0 shadow-inner transition-all duration-1000 ease-out ${
                                            reportLoaded ? 'scale-100 opacity-100 rotate-0' : 'scale-50 opacity-0 -rotate-90'
                                        }`}
                                        style={{
                                            background: 'conic-gradient(#10b981 0deg 130deg, #06b6d4 130deg 165deg, #475569 165deg 260deg, #60a5fa 260deg 360deg)',
                                        }}
                                    />
                                </div>

                                <div className="p-4 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-col justify-between">
                                    <div className="text-xs font-bold text-foreground mb-2">{t('Task Priority Distribution')}</div>
                                    <div className="flex items-end gap-4 h-28 px-4 pt-2">
                                        {[
                                            { label: t('High'), pct: '88%' },
                                            { label: t('Medium'), pct: '88%' },
                                            { label: t('Low'), pct: '22%' },
                                        ].map((bar) => (
                                            <div key={bar.label} className="flex-1 h-full flex flex-col items-center justify-end gap-1.5">
                                                <div
                                                    className="w-full rounded-t-lg transition-all duration-1000 ease-out"
                                                    style={{ height: reportLoaded ? bar.pct : '0%', backgroundColor: '#8b5cf6' }}
                                                />
                                                <span className="text-[10px] font-semibold text-muted-foreground">{bar.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Users & Milestones Summary */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-2">
                                    <div className="font-bold text-foreground">{t('Users')} (8)</div>
                                    {['John Smith', 'Michael Brown', 'David Wilson'].map((u, i) => (
                                        <div key={u} className="flex items-center justify-between py-1 border-t border-gray-100 dark:border-zinc-800 text-[11px]">
                                            <span className="font-semibold text-foreground">{u}</span>
                                            <span className="text-muted-foreground">{t('Assigned')}: {2 + i} · {t('Done')}: {1 + i}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-3.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-2">
                                    <div className="font-bold text-foreground">{t('Milestones')} (5)</div>
                                    {[
                                        { name: 'Project Initiation & Planning', cost: '$8,500.00' },
                                        { name: 'System Architecture Design', cost: '$15,000.00' },
                                        { name: 'Backend Development Phase 1', cost: '$25,000.00' },
                                    ].map((m) => (
                                        <div key={m.name} className="flex items-center justify-between py-1 border-t border-gray-100 dark:border-zinc-800 text-[11px]">
                                            <span className="font-semibold text-foreground truncate">{m.name}</span>
                                            <span className="font-bold" style={{ color: primaryColor }}>{m.cost}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
