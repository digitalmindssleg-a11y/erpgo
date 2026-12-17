import { useEffect, useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DataTable } from '@/components/ui/data-table';
import NoRecordsFound from '@/components/no-records-found';
import { FolderKanban, Flag, CheckSquare, Bug, Paperclip, Users, Activity, Calendar, DollarSign, Clock, Image, File, FileText, Video, Music, Download, Eye, CalendarDays, ChevronRight, LayoutDashboard, GitBranch, ShieldAlert } from 'lucide-react';
import { formatCurrency, formatDate, formatDateTime, downloadFile, getImagePath } from '@/utils/helpers';
import BadgeUI from '@/components/badge-ui';
import KanbanBoard, { KanbanTask, KanbanColumn } from '@/components/kanban-board';

interface SharedProjectProps {
    project: {
        id: number;
        name: string;
        description?: string;
        budget?: number;
        start_date?: string;
        end_date?: string;
        status: string;
        milestones: Array<{ id: number; title: string; cost: number; status: string; progress?: number; start_date?: string; end_date?: string }>;
        tasks: Array<{ id: number; title: string; priority?: string; description?: string; due_date?: string; task_stage?: { id: number; name: string; color: string } }>;
        bugs: Array<{ id: number; title: string; priority?: string; description?: string; bug_stage?: { id: number; name: string; color: string } }>;
        files: Array<{ id: number; file_name?: string; name?: string; file_path?: string }>;
        team_members: Array<{ id: number; name: string; avatar?: string; email?: string }>;
        clients: Array<{ id: number; name: string; avatar?: string; email?: string }>;
        activity_logs: Array<{ id: number; remark?: string; log_type?: string; created_at: string }>;
    };
    sharedModules: string[];
}

const MODULE_META: Record<string, { label: string; icon: any }> = {
    overview: { label: 'Overview', icon: LayoutDashboard },
    milestones: { label: 'Milestones', icon: GitBranch },
    tasks: { label: 'Tasks', icon: CheckSquare },
    bugs: { label: 'Bugs', icon: ShieldAlert },
    files: { label: 'Files', icon: Paperclip },
    team: { label: 'Team & Clients', icon: Users },
    activity: { label: 'Activity', icon: Activity },
};

const themeColors: Record<string, string> = {
    blue: '#3b82f6',
    green: '#10b77f',
    purple: '#8b5cf6',
    orange: '#f97316',
    red: '#ef4444',
};

function hexToHsl(hex: string) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext || '')) return <Image className="h-5 w-5 text-blue-500" />;
    if (['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'].includes(ext || '')) return <Video className="h-5 w-5 text-purple-500" />;
    if (['mp3', 'wav', 'flac', 'aac', 'ogg'].includes(ext || '')) return <Music className="h-5 w-5 text-green-500" />;
    if (['txt', 'doc', 'docx', 'pdf', 'rtf'].includes(ext || '')) return <FileText className="h-5 w-5 text-red-500" />;
    return <File className="h-5 w-5 text-gray-500" />;
};

const isImageFile = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    return ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext || '');
};

const getActivityIcon = (remark: string) => {
    const lower = remark.toLowerCase();
    if (lower.includes('task')) return <CheckSquare className="h-4 w-4 text-purple-600 dark:text-purple-400" />;
    if (lower.includes('milestone')) return <Flag className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
    if (lower.includes('file') || lower.includes('attachment') || lower.includes('upload')) return <Paperclip className="h-4 w-4 text-orange-600 dark:text-orange-400" />;
    return <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
};

function ExpandableText({ text, className = '', t }: { text: string; className?: string; t: (k: string) => string }) {
    const [expanded, setExpanded] = useState(false);
    const [isClamped, setIsClamped] = useState(false);
    const pRef = (el: HTMLParagraphElement | null) => {
        if (el) setIsClamped(el.scrollHeight > el.clientHeight + 1);
    };
    return (
        <div className={className}>
            <p
                ref={expanded ? undefined : pRef}
                className={`text-xs text-gray-500 dark:text-gray-400 leading-relaxed whitespace-pre-line ${expanded ? '' : 'line-clamp-2'
                    }`}
            >
                {text}
            </p>
            {(isClamped || expanded) && (
                <button
                    onClick={(e) => { e.stopPropagation(); setExpanded(v => !v); }}
                    className="text-xs text-primary font-medium mt-1 hover:underline"
                >
                    {expanded ? t('Show less') : t('Show more')}
                </button>
            )}
        </div>
    );
}

const RTL_LANGS = new Set(['ar', 'he', 'fa', 'ur']);

export default function SharedContent() {
    const { t, i18n } = useTranslation();
    const { project, sharedModules = [], companyAllSetting } = usePage().props as any;
    const availableTabs = sharedModules.filter((m) => MODULE_META[m]);
    const [activeTab, setActiveTab] = useState(availableTabs[0] || 'overview');
    const [lang, setLang] = useState(companyAllSetting.defaultLanguage || 'en');

    // dir: start from brandSettings.layoutDirection, then update on language change
    const [dir, setDir] = useState<'ltr' | 'rtl'>(
        RTL_LANGS.has(lang) || (companyAllSetting.layoutDirection === 'rtl') ? 'rtl' : 'ltr'
    );

    const isDark = companyAllSetting.themeMode === 'dark';

    useEffect(() => {
        // Set --primary CSS variable from companyAllSetting
        const hex = companyAllSetting.themeColor === 'custom'
            ? (companyAllSetting.customColor || '#10b77f')
            : (themeColors[companyAllSetting.themeColor] || '#10b77f');
        document.documentElement.style.setProperty('--primary', hexToHsl(hex));
        document.documentElement.style.setProperty('--primary-foreground', '0 0% 98%');

        if (i18n.language != companyAllSetting.defaultLanguage) {
            i18n.changeLanguage(companyAllSetting.defaultLanguage || 'en');
        }
        const handler = (lang: string) => {
            setLang(lang);
            setDir(RTL_LANGS.has(lang) ? 'rtl' : 'ltr');
        };
        i18n.on('languageChanged', handler);
        return () => i18n.off('languageChanged', handler);
    }, [i18n]);

    const tabClass = (key: string) =>
        `flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all whitespace-nowrap flex-shrink-0 ${activeTab === key
            ? 'bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary border border-primary/30 dark:border-primary/40 hover:bg-primary/10 dark:hover:bg-primary/20 hover:text-primary dark:hover:text-primary hover:border-primary/30 dark:hover:border-primary/40'
            : 'border border-transparent text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-zinc-800/50'
        }`;

    const statusBadgeClass = (status: string) => {
        if (status === 'Ongoing') return 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-900/30 dark:text-blue-300 dark:ring-blue-800/50';
        if (status === 'Onhold') return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-900/30 dark:text-amber-300 dark:ring-amber-800/50';
        if (status === 'Finished') return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/30 dark:text-emerald-300 dark:ring-emerald-800/50';
        return 'bg-gray-50 text-gray-600 ring-gray-500/20 dark:bg-zinc-800/40 dark:text-gray-400 dark:ring-zinc-700/30';
    };

    return (
        <div className={`relative${isDark ? ' dark' : ''}`} dir={dir}>
            <style>{`
                .sp-bg {
                    background:
                        radial-gradient(ellipse at 10% 15%, hsl(var(--primary)/0.10) 0%, transparent 45%),
                        radial-gradient(ellipse at 90% 85%, hsl(var(--primary)/0.08) 0%, transparent 42%),
                        linear-gradient(160deg, #f8faff 0%, #f4f8f4 50%, #fafaf8 100%);
                }
                .dark .sp-bg {
                    background:
                        radial-gradient(ellipse at 10% 15%, hsl(var(--primary)/0.12) 0%, transparent 45%),
                        radial-gradient(ellipse at 90% 85%, hsl(var(--primary)/0.10) 0%, transparent 42%),
                        #08080f;
                }

                /* Header water animation */
                .sp-header-water {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    pointer-events: none;
                    z-index: 0;
                    border-radius: inherit;
                }

                .sp-header-water-fill {
                    position: absolute;
                    inset: 72% 0 0;
                    background: hsl(var(--primary) / 0.12);
                }

                .sp-header-wave {
                    position: absolute;
                    width: 150%;
                    height: 35%;
                    left: -25%;
                    top: 60%;
                    transform-origin: center;
                    will-change: transform, border-radius;
                }

                .sp-header-wave-1 {
                    background: hsl(var(--primary) / 0.13);
                    animation: sp-header-wave-1 10s ease-in-out infinite alternate;
                }

                .sp-header-wave-2 {
                    top: 65%;
                    height: 30%;
                    left: -20%;
                    width: 140%;
                    background: hsl(var(--primary) / 0.09);
                    animation: sp-header-wave-2 14s ease-in-out infinite alternate;
                }

                @keyframes sp-header-wave-1 {
                    0% {
                        transform: translateX(-2%) translateY(0) rotate(-1deg);
                        border-radius: 48% 52% 0 0 / 20% 15% 0 0;
                    }
                    50% {
                        transform: translateX(1%) translateY(-7px) rotate(0deg);
                        border-radius: 42% 58% 0 0 / 15% 25% 0 0;
                    }
                    100% {
                        transform: translateX(3%) translateY(2px) rotate(1deg);
                        border-radius: 55% 45% 0 0 / 25% 15% 0 0;
                    }
                }

                @keyframes sp-header-wave-2 {
                    0% {
                        transform: translateX(2%) translateY(3px) rotate(1deg);
                        border-radius: 55% 45% 0 0 / 18% 13% 0 0;
                    }
                    50% {
                        transform: translateX(-2%) translateY(-5px) rotate(-0.5deg);
                        border-radius: 45% 55% 0 0 / 13% 22% 0 0;
                    }
                    100% {
                        transform: translateX(-4%) translateY(1px) rotate(-1deg);
                        border-radius: 52% 48% 0 0 / 22% 15% 0 0;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .sp-header-wave {
                        animation: none !important;
                    }
                }
                @keyframes sp-float-1 {
                    0%,100% { transform: translate3d(0,0,0) scale(1); }
                    35%     { transform: translate3d(65px,45px,0) scale(1.12); }
                    70%     { transform: translate3d(-25px,85px,0) scale(0.94); }
                }
                @keyframes sp-float-2 {
                    0%,100% { transform: translate3d(0,0,0) scale(1); }
                    40%     { transform: translate3d(-80px,-60px,0) scale(1.13); }
                    75%     { transform: translate3d(35px,-25px,0) scale(0.92); }
                }
                @keyframes sp-float-3 {
                    0%,100% { transform: translate3d(0,0,0) scale(1); }
                    50%     { transform: translate3d(75px,-55px,0) scale(1.2); }
                }
                @keyframes sp-icon-float {
                    0%,100% { transform: translateY(0px); opacity: 0.22; }
                    50%     { transform: translateY(-16px); opacity: 0.38; }
                }
                @keyframes sp-icon-float-r {
                    0%,100% { transform: translateY(0px); opacity: 0.18; }
                    50%     { transform: translateY(-12px); opacity: 0.32; }
                }
                @keyframes sp-icon-float-s {
                    0%,100% { transform: translateY(0px) scale(1); opacity: 0.20; }
                    50%     { transform: translateY(-14px) scale(1.08); opacity: 0.35; }
                }
                @keyframes sp-water {
                    0%,100% { opacity: 1; }
                    50%     { opacity: 0.7; }
                }
                @keyframes sp-water-2 {
                    0%,100% { opacity: 0.6; }
                    50%     { opacity: 1; }
                }

                @media (prefers-reduced-motion: reduce) {
                    .sp-header-wave {
                        animation: none !important;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .sp-bg *,
                    .sp-bg *::before,
                    .sp-bg *::after {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        scroll-behavior: auto !important;
                    }
                }

                @media (max-width: 640px) {
                    .sp-bg {
                        background-size: cover;
                    }
                }
            `}</style>

            {/* Animated background */}
            <div className="sp-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                {/* Subtle orbs — very low opacity so bg stays clean white */}
                {/* Floating lucide icons */}
                {([
                    { icon: FolderKanban, top: '6%', left: '3%', size: 52, anim: 'sp-icon-float', dur: '9s', delay: '0s' },
                    { icon: CheckSquare, top: '20%', left: '91%', size: 46, anim: 'sp-icon-float-r', dur: '11s', delay: '1s' },
                    { icon: Flag, top: '70%', left: '2%', size: 44, anim: 'sp-icon-float-s', dur: '8s', delay: '2s' },
                    { icon: Bug, top: '83%', left: '87%', size: 48, anim: 'sp-icon-float', dur: '13s', delay: '0.5s' },
                    { icon: Paperclip, top: '44%', left: '95%', size: 42, anim: 'sp-icon-float-r', dur: '10s', delay: '3s' },
                    { icon: Users, top: '58%', left: '89%', size: 50, anim: 'sp-icon-float-s', dur: '12s', delay: '1.5s' },
                    { icon: Activity, top: '13%', left: '87%', size: 44, anim: 'sp-icon-float', dur: '7s', delay: '2.5s' },
                    { icon: Calendar, top: '88%', left: '18%', size: 46, anim: 'sp-icon-float-r', dur: '9s', delay: '0.8s' },
                    { icon: DollarSign, top: '4%', left: '54%', size: 40, anim: 'sp-icon-float-s', dur: '11s', delay: '4s' },
                    { icon: Clock, top: '76%', left: '48%', size: 42, anim: 'sp-icon-float', dur: '8s', delay: '1.2s' },
                    { icon: GitBranch, top: '36%', left: '1%', size: 44, anim: 'sp-icon-float-r', dur: '14s', delay: '0.3s' },
                    { icon: ShieldAlert, top: '53%', left: '7%', size: 40, anim: 'sp-icon-float-s', dur: '10s', delay: '3.5s' },
                ] as Array<{ icon: any; top: string; left: string; size: number; anim: string; dur: string; delay: string }>).map((item, i) => {
                    const Icon = item.icon;
                    return (
                        <div key={i} style={{ position: 'absolute', top: item.top, left: item.left, animation: `${item.anim} ${item.dur} ${item.delay} ease-in-out infinite`, color: 'hsl(var(--primary))', opacity: 0.22 }}>
                            <Icon style={{ width: item.size, height: item.size, strokeWidth: 1.4 }} />
                        </div>
                    );
                })}
            </div>

            <Head title={project.name} />

            {/* Top bar — floating card like reference */}
            <div className="relative z-10 w-full max-w-[1400px] mt-10 mx-auto px-3 sm:px-5 lg:px-8 pt-3 sm:pt-5 lg:pt-6">
                <div className="relative flex flex-wrap items-center justify-between gap-3 px-3 sm:px-5 py-3 sm:py-4 rounded-2xl shadow-sm border border-primary/20 dark:border-primary/30 overflow-hidden" style={{ background: 'hsl(var(--primary)/0.06)' }}>
                    {/* Water shimmer — two soft light bands drifting slowly */}
                    <div className="sp-header-water">
                        <div className="sp-header-water-fill" />

                        <div className="sp-header-wave sp-header-wave-1" />

                        <div className="sp-header-wave sp-header-wave-2" />
                    </div>
                    {/* Header content */}
                    <div className="relative z-10 flex items-center gap-2 shrink-0">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                            <FolderKanban className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                        </div>

                        <div className="min-w-0">
                            <div className="text-sm sm:text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight truncate">
                                {project.name}
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-2 shrink-0 flex-wrap justify-end">
                        <BadgeUI className={statusBadgeClass(project.status)}>
                            {t(project.status)}
                        </BadgeUI>
                        <div className='dark:text-white'>
                            <LanguageSwitcher lang={lang} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main layout — sidebar + content both as floating panels */}
            <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-4 sm:gap-5 p-3 sm:p-5 lg:px-8 lg:py-6 items-stretch lg:items-start">

                {/* Sidebar navigation — horizontal scrollable on mobile, vertical on lg+ */}
                {availableTabs.length > 1 && (
                    <aside className="w-full lg:w-52 xl:w-56 lg:shrink-0 lg:sticky lg:top-5">
                        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-200 dark:border-zinc-800 p-3 lg:p-4">
                            <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto overflow-y-hidden hide-scrollbar lg:overflow-visible pb-1 lg:pb-0">
                                {availableTabs.map((key) => {
                                    const Icon = MODULE_META[key].icon;
                                    const isActive = activeTab === key;
                                    return (
                                        <button
                                            key={key}
                                            type="button"
                                            onClick={() => setActiveTab(key)}
                                            className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 lg:w-full lg:justify-between ${isActive
                                                ? 'bg-primary text-white dark:text-black shadow-sm'
                                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-800 hover:text-primary dark:hover:text-primary'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2">
                                                <Icon className="h-4 w-4 shrink-0" />
                                                <span>{t(MODULE_META[key].label)}</span>
                                            </span>
                                            <ChevronRight className={`h-3.5 w-3.5 shrink-0 hidden lg:block ${isActive ? 'opacity-70' : 'opacity-25'}`} />
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    </aside>
                )}

                {/* Content area — floating card panel */}
                <main className="flex-1 w-full min-w-0">
                    <div className="w-full min-w-0 overflow-hidden bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-200 dark:border-zinc-800 p-3 sm:p-5 lg:p-6">
                        <div className="space-y-6">

                            {/* Overview */}
                            {activeTab === 'overview' && (
                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{t('Project Overview')}</h2>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{t('Complete project details and statistics')}</p>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
                                        <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                            <CardContent className="p-4">
                                                <div className="text-xs text-muted-foreground flex items-center gap-1.5 mb-1"><DollarSign className="h-3.5 w-3.5 text-primary" />{t('Budget')}</div>
                                                <div className="text-lg font-bold text-gray-900 dark:text-gray-100">{formatCurrency(project.budget || 0)}</div>
                                            </CardContent>
                                        </Card>
                                        <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                            <CardContent className="p-4">
                                                <div className="text-xs text-muted-foreground flex items-center gap-1.5 mb-1"><Calendar className="h-3.5 w-3.5 text-primary" />{t('Start Date')}</div>
                                                <div className="text-lg font-bold text-gray-900 dark:text-gray-100">{project.start_date ? formatDate(project.start_date) : '—'}</div>
                                            </CardContent>
                                        </Card>
                                        <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                            <CardContent className="p-4">
                                                <div className="text-xs text-muted-foreground flex items-center gap-1.5 mb-1"><Calendar className="h-3.5 w-3.5 text-primary" />{t('End Date')}</div>
                                                <div className={`text-lg font-bold ${project.end_date && new Date(project.end_date) < new Date() ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'}`}>
                                                    {project.end_date ? formatDate(project.end_date) : '—'}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                    {project.description && (
                                        <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                            <CardHeader className="p-4 sm:p-6 border-b border-gray-200 dark:border-zinc-800">
                                                <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                                                    <FolderKanban className="h-5 w-5 text-primary" />{t('Description')}
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="p-4 sm:p-6">
                                                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line break-words">
                                                    {project.description}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    )}
                                </div>
                            )}

                            {/* Milestones */}
                            {activeTab === 'milestones' && (
                                <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                    <CardHeader className="p-4 sm:p-6 border-b border-gray-200 dark:border-zinc-800">
                                        <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                                            <GitBranch className="h-5 w-5 text-primary" />{t('Milestones')}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0 overflow-x-auto">
                                        <div className="w-full overflow-x-auto overflow-y-auto max-h-[70vh] scrollbar-thin rounded-b-xl">
                                            <div className="min-w-[750px]">
                                                <DataTable
                                                    data={project.milestones || []}
                                                    columns={[
                                                        { key: 'title', header: t('Title') },
                                                        { key: 'cost', header: t('Cost'), render: (value: any) => value ? formatCurrency(value) : '-' },
                                                        { key: 'start_date', header: t('Start Date'), type: 'date' as const },
                                                        {
                                                            key: 'end_date',
                                                            header: t('End Date'),
                                                            render: (value: string) => {
                                                                if (!value) return '-';
                                                                const isOverdue = new Date(value) < new Date();
                                                                return (
                                                                    <span className={`flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap  ${isOverdue ? 'text-red-600 dark:text-red-400 font-semibold' : ''}`}>
                                                                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                                                                        <span>{formatDate(value)}</span>
                                                                    </span>
                                                                );
                                                            }
                                                        },
                                                        {
                                                            key: 'status',
                                                            header: t('Status'),
                                                            render: (value: string) => (
                                                                <BadgeUI className={`${value === 'Complete' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/30 dark:text-emerald-300 dark:ring-emerald-800/50' :
                                                                    value === 'Ongoing' ? 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-900/30 dark:text-amber-300 dark:ring-amber-800/50' :
                                                                        'bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-300 dark:ring-red-800/50'}`}>
                                                                    {t(value)}
                                                                </BadgeUI>
                                                            )
                                                        },
                                                        {
                                                            key: 'progress',
                                                            header: t('Progress'),
                                                            render: (value: number) => {
                                                                const pct = value || 0;
                                                                return (
                                                                    <div className="flex items-center gap-2 min-w-24">
                                                                        <div className="flex-1 bg-primary/10 dark:bg-primary/15 rounded-full h-1.5">
                                                                            <div className="bg-primary/80 h-1.5 rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
                                                                        </div>
                                                                        <span className="text-xs font-medium text-gray-600 dark:text-gray-400 min-w-8">{pct}%</span>
                                                                    </div>
                                                                );
                                                            }
                                                        },
                                                    ]}
                                                    className="rounded-none"
                                                    emptyState={
                                                        <NoRecordsFound icon={FolderKanban} title={t('No milestones found')} description={t('No milestones have been added to this project.')} hasFilters={false} onClearFilters={() => { }} className="h-auto" />
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Tasks */}
                            {activeTab === 'tasks' && (() => {
                                const priorityConfig: Record<string, string> = {
                                    Low: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:ring-emerald-800',
                                    Medium: 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:ring-amber-800',
                                    High: 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-800',
                                };
                                const TaskCard = ({ task }: { task: KanbanTask }) => (
                                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-600 p-3.5 mb-2.5 hover:shadow-lg transition-all duration-200 select-none">
                                        <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-100 leading-snug line-clamp-2">{task.title}</h4>
                                        <div className="flex items-center gap-1.5 mt-2.5">
                                            {task.priority && <BadgeUI className={priorityConfig[task.priority] ?? priorityConfig['Medium']}>{t(task.priority)}</BadgeUI>}
                                            {task.due_date && new Date(task.due_date) < new Date() && <BadgeUI className="bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-300 dark:ring-red-800/50">{t('Overdue')}</BadgeUI>}
                                        </div>
                                        {task.milestone?.title && (
                                            <div className="mt-2.5">
                                                <BadgeUI className="bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-900/30 dark:text-violet-400 dark:ring-violet-800">
                                                    <span className="truncate max-w-[160px]">{task.milestone.title}</span>
                                                </BadgeUI>
                                            </div>
                                        )}
                                        <div className="flex items-center justify-end mt-3 pt-2.5 border-t border-gray-300 dark:border-gray-600">
                                            {task.due_date && (
                                                <div className="flex items-center gap-1 text-xs font-medium text-gray-400 dark:text-gray-500">
                                                    <Calendar className="h-3 w-3 shrink-0" /><span>{formatDate(task.due_date)}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                                const stageMap = new Map<string, { id: string; title: string; color: string }>();
                                project.tasks.forEach(t => {
                                    if (t.task_stage) {
                                        const id = t.task_stage.name.toLowerCase().replace(/\s+/g, '-');
                                        if (!stageMap.has(id)) stageMap.set(id, { id, title: t.task_stage.name, color: t.task_stage.color });
                                    }
                                });
                                const columns: KanbanColumn[] = Array.from(stageMap.values());
                                const tasksByColumn: Record<string, KanbanTask[]> = {};
                                columns.forEach(c => { tasksByColumn[c.id] = []; });
                                project.tasks.forEach(t => {
                                    const colId = t.task_stage ? t.task_stage.name.toLowerCase().replace(/\s+/g, '-') : 'uncategorized';
                                    if (!tasksByColumn[colId]) tasksByColumn[colId] = [];
                                    tasksByColumn[colId].push(t as unknown as KanbanTask);
                                });
                                return project.tasks.length === 0 ? (
                                    <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                        <CardHeader className="p-4 sm:p-6 border-b border-gray-200 dark:border-zinc-800">
                                            <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                                                <CheckSquare className="h-5 w-5 text-primary" />{t('Tasks')}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-4 sm:p-6">
                                            <p className="text-sm text-muted-foreground text-center py-6">{t('No tasks found.')}</p>
                                        </CardContent>
                                    </Card>
                                ) : (
                                    <div className="w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden overscroll-x-contain">
                                        <div className="min-w-max">
                                            <KanbanBoard tasks={tasksByColumn} columns={columns} taskCard={TaskCard} />
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* Bugs */}
                            {activeTab === 'bugs' && (() => {
                                const priorityConfig: Record<string, string> = {
                                    Low: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:ring-emerald-800',
                                    Medium: 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:ring-amber-800',
                                    High: 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-800',
                                    Critical: 'bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:ring-purple-800',
                                };
                                const BugCard = ({ task }: { task: KanbanTask }) => (
                                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-600 p-3.5 mb-2.5 hover:shadow-lg transition-all duration-200 select-none">
                                        <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-100 leading-snug line-clamp-2">{task.title}</h4>
                                        {task.priority && <div className="mt-2.5"><BadgeUI className={priorityConfig[task.priority] ?? priorityConfig['High']}>{t(task.priority)}</BadgeUI></div>}
                                        {task.description && <ExpandableText text={task.description} className="mt-2" t={t} />}
                                        <div className="flex items-center justify-end mt-3 pt-2.5 border-t border-gray-300 dark:border-gray-600">
                                            {task.created_at && (
                                                <div className="flex items-center gap-1 text-xs font-medium text-gray-400 dark:text-gray-500">
                                                    <Calendar className="h-3 w-3 shrink-0" /><span>{formatDate(task.created_at)}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                                const stageMap = new Map<string, { id: string; title: string; color: string }>();
                                project.bugs.forEach(b => {
                                    if (b.bug_stage) {
                                        const id = b.bug_stage.name.toLowerCase().replace(/\s+/g, '-');
                                        if (!stageMap.has(id)) stageMap.set(id, { id, title: b.bug_stage.name, color: b.bug_stage.color });
                                    }
                                });
                                const columns: KanbanColumn[] = Array.from(stageMap.values());
                                const bugsByColumn: Record<string, KanbanTask[]> = {};
                                columns.forEach(c => { bugsByColumn[c.id] = []; });
                                project.bugs.forEach(b => {
                                    const colId = b.bug_stage ? b.bug_stage.name.toLowerCase().replace(/\s+/g, '-') : 'uncategorized';
                                    if (!bugsByColumn[colId]) bugsByColumn[colId] = [];
                                    bugsByColumn[colId].push(b as unknown as KanbanTask);
                                });
                                return project.bugs.length === 0 ? (
                                    <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                        <CardHeader className="p-4 sm:p-6 border-b border-gray-200 dark:border-zinc-800">
                                            <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                                                <ShieldAlert className="h-5 w-5 text-primary" />{t('Bugs')}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-4 sm:p-6">
                                            <p className="text-sm text-muted-foreground text-center py-6">{t('No bugs found.')}</p>
                                        </CardContent>
                                    </Card>
                                ) : (
                                    <div className="w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden overscroll-x-contain">
                                        <div className="min-w-max">
                                            <KanbanBoard tasks={bugsByColumn} columns={columns} taskCard={BugCard} />
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* Files */}
                            {activeTab === 'files' && (
                                <div className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 sm:p-6 shadow-sm flex flex-col">
                                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">{t('Files')}</h4>
                                    {project?.files?.length > 0 ? (
                                        <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3 sm:gap-4 overflow-y-auto overflow-x-hidden max-h-[60vh] p-1">
                                            {project.files.map((file) => {
                                                const getIcon = (name: string) => {
                                                    const ext = name.split('.').pop()?.toLowerCase();
                                                    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext || '')) return <Image className="h-5 w-5 text-blue-500" />;
                                                    if (['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'].includes(ext || '')) return <Video className="h-5 w-5 text-purple-500" />;
                                                    if (['mp3', 'wav', 'flac', 'aac', 'ogg'].includes(ext || '')) return <Music className="h-5 w-5 text-green-500" />;
                                                    if (['txt', 'doc', 'docx', 'pdf', 'rtf'].includes(ext || '')) return <FileText className="h-5 w-5 text-red-500" />;
                                                    return <File className="h-5 w-5 text-gray-500" />;
                                                };
                                                const isImg = (name: string) => ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(name.split('.').pop()?.toLowerCase() || '');
                                                const url = getImagePath(file.file_path);
                                                return (
                                                    <div key={file.id} className="aspect-square flex flex-col relative border border-gray-300 dark:border-zinc-700 rounded-xl overflow-hidden bg-gray-50 dark:bg-zinc-800/40 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-all group">
                                                        <div className="flex-1 flex items-center justify-center p-3 relative overflow-hidden bg-white/40 dark:bg-zinc-900/20">
                                                            {isImg(file.file_path) ? (
                                                                <img src={url} alt={file.file_name} className="w-full h-full object-contain rounded-lg" />
                                                            ) : (
                                                                <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-xl border border-gray-100 dark:border-zinc-800 flex items-center justify-center shadow-sm">
                                                                    {getIcon(file.file_name)}
                                                                </div>
                                                            )}
                                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-1.5 backdrop-blur-[1px]">
                                                                <TooltipProvider>
                                                                    <Tooltip delayDuration={0}>
                                                                        <TooltipTrigger asChild>
                                                                            <Button size="sm" variant="secondary" onClick={() => window.open(url, '_blank')} className="h-8 w-8 p-0 bg-white hover:bg-gray-100 text-gray-800 rounded-lg shadow">
                                                                                <Eye className="h-4 w-4 text-green-600" />
                                                                            </Button>
                                                                        </TooltipTrigger>
                                                                        <TooltipContent><p>{t('View')}</p></TooltipContent>
                                                                    </Tooltip>
                                                                </TooltipProvider>
                                                                <TooltipProvider>
                                                                    <Tooltip delayDuration={0}>
                                                                        <TooltipTrigger asChild>
                                                                            <Button size="sm" variant="secondary" onClick={() => downloadFile(url)} className="h-8 w-8 p-0 bg-white hover:bg-gray-100 text-gray-800 rounded-lg shadow">
                                                                                <Download className="h-4 w-4 text-blue-600" />
                                                                            </Button>
                                                                        </TooltipTrigger>
                                                                        <TooltipContent><p>{t('Download')}</p></TooltipContent>
                                                                    </Tooltip>
                                                                </TooltipProvider>
                                                            </div>
                                                        </div>
                                                        <div className="p-3 border-t border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/60 flex flex-col min-w-0">
                                                            <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 truncate" title={file.file_name}>{file.file_name}</p>
                                                            <div className="mt-1">
                                                                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[9px] font-bold tracking-wide bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary/90 border border-primary/20 dark:border-primary/30">
                                                                    {file.file_path.split('.').pop()?.toUpperCase() || 'FILE'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12 text-gray-500 dark:text-gray-400 flex flex-col items-center justify-center">
                                            <File className="h-12 w-12 mx-auto mb-2 opacity-40" />
                                            <p className="text-sm">{t('No files uploaded yet')}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Team */}
                            {activeTab === 'team' && (
                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
                                    <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                        <CardHeader className="flex flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-zinc-800">
                                            <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                                                <Users className="h-5 w-5 text-primary" />{t('Team Members')}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-4 sm:p-6">
                                            <div className="space-y-2 max-h-96 overflow-y-auto">
                                                {project.team_members.map((member) => (
                                                    <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-zinc-800/40 border border-gray-200 dark:border-zinc-800 rounded-lg">
                                                        <Avatar className="h-10 w-10 border border-gray-200 dark:border-zinc-700">
                                                            {member.avatar ? <img src={getImagePath(member.avatar)} alt={member.name} className="h-full w-full object-cover rounded-full" /> : (
                                                                <AvatarFallback className="bg-primary/10 text-primary font-bold text-sm">
                                                                    {member.name?.split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase()}
                                                                </AvatarFallback>
                                                            )}
                                                        </Avatar>
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{member.name}</span>
                                                            <span className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{member.email || '-'}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                                {project.team_members.length === 0 && <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">{t('No team members added yet.')}</p>}
                                            </div>
                                        </CardContent>
                                    </Card>
                                    <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
                                        <CardHeader className="flex flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-zinc-800">
                                            <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                                                <Users className="h-5 w-5 text-primary" />{t('Clients')}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-4 sm:p-6">
                                            <div className="space-y-2 max-h-96 overflow-y-auto">
                                                {project.clients?.map((client) => (
                                                    <div key={client.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-zinc-800/40 border border-gray-200 dark:border-zinc-800 rounded-lg">
                                                        <Avatar className="h-10 w-10 border border-gray-200 dark:border-zinc-700">
                                                            {client.avatar ? <img src={getImagePath(client.avatar)} alt={client.name} className="h-full w-full object-cover rounded-full" /> : (
                                                                <AvatarFallback className="bg-primary/10 text-primary font-bold text-sm">
                                                                    {client.name?.split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase()}
                                                                </AvatarFallback>
                                                            )}
                                                        </Avatar>
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{client.name}</span>
                                                            <span className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{client.email || '-'}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                                {(!project.clients || project.clients.length === 0) && <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">{t('No clients added yet.')}</p>}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            )}

                            {/* Activity */}
                            {activeTab === 'activity' && (
                                <Card className="shadow-sm border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 flex flex-col">
                                    <CardHeader className="p-4 sm:p-6 border-b border-gray-200 dark:border-zinc-800">
                                        <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                                            <Activity className="h-5 w-5 text-primary" />{t('Recent Activity')}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
                                        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 max-h-[60vh] pe-2">
                                            {project?.activity_logs?.length > 0 ? (
                                                <div className="relative border-s border-gray-200 dark:border-zinc-800 ms-5 sm:ms-12 lg:ms-28 ps-5 sm:ps-7 lg:ps-8 space-y-5 sm:space-y-6 py-4 me-1 sm:me-3">
                                                    {(() => {
                                                        return project.activity_logs.map((log) => {
                                                            const lower = log.remark?.toLowerCase() || '';
                                                            const icon = lower.includes('task') ? <CheckSquare className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                                                : lower.includes('milestone') ? <Flag className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                                                                    : (lower.includes('file') || lower.includes('upload')) ? <Paperclip className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                                                        : <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
                                                            return (
                                                                <div key={log.id} className="relative">
                                                                    <div className="absolute -start-[36px] sm:-start-[44px] top-[18px] w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center z-10 shadow-sm">{icon}</div>
                                                                    <div className="p-3 sm:p-4 min-w-0 break-words bg-white dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
                                                                        <div className="text-sm font-semibold text-gray-900 dark:text-gray-100" dangerouslySetInnerHTML={{ __html: log.remark }} />
                                                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 flex items-center gap-1.5 font-medium">
                                                                            <Clock className="h-3.5 w-3.5 text-gray-400" />{formatDateTime(log.created_at)}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            );
                                                        });
                                                    })()}
                                                </div>
                                            ) : (
                                                <div className="text-center py-12 text-gray-500 dark:text-gray-400 flex flex-col items-center justify-center">
                                                    <Activity className="h-12 w-12 mx-auto mb-2 opacity-40" />
                                                    <p>{t('No recent activity')}</p>
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
