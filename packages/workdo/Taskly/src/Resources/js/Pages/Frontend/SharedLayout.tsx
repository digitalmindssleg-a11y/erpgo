import { useEffect, useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FolderKanban, Flag, CheckSquare, Bug, Paperclip, Users, Activity, Calendar, DollarSign, Clock, GitBranch, ShieldAlert } from 'lucide-react';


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

const RTL_LANGS = new Set(['ar', 'he', 'fa', 'ur']);

export default function SharedLayout({ children }: { children: React.ReactNode }) {
    const { i18n } = useTranslation();
    const { project, companyAllSetting } = usePage().props as any;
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

                    // Additional floating icons
                    { icon: FolderKanban, top: '32%', left: '16%', size: 38, anim: 'sp-icon-float-r', dur: '12s', delay: '2s' },
                    { icon: CheckSquare, top: '8%', left: '75%', size: 36, anim: 'sp-icon-float-s', dur: '10s', delay: '1s' },
                    { icon: Bug, top: '65%', left: '76%', size: 40, anim: 'sp-icon-float-r', dur: '13s', delay: '3s' },
                    { icon: Users, top: '28%', left: '63%', size: 42, anim: 'sp-icon-float', dur: '11s', delay: '0.5s' },
                    { icon: Activity, top: '48%', left: '25%', size: 36, anim: 'sp-icon-float-s', dur: '9s', delay: '2.5s' },
                    { icon: Calendar, top: '92%', left: '68%', size: 38, anim: 'sp-icon-float', dur: '12s', delay: '1.5s' },
                    { icon: DollarSign, top: '24%', left: '43%', size: 34, anim: 'sp-icon-float-r', dur: '8s', delay: '4s' },
                    { icon: Clock, top: '60%', left: '38%', size: 36, anim: 'sp-icon-float-s', dur: '14s', delay: '0.8s' },
                    { icon: GitBranch, top: '82%', left: '30%', size: 38, anim: 'sp-icon-float', dur: '10s', delay: '2s' },
                    { icon: ShieldAlert, top: '15%', left: '25%', size: 34, anim: 'sp-icon-float-r', dur: '11s', delay: '3s' },
                    { icon: Paperclip, top: '38%', left: '81%', size: 36, anim: 'sp-icon-float-s', dur: '9s', delay: '1.2s' },
                    { icon: Flag, top: '90%', left: '92%', size: 38, anim: 'sp-icon-float-r', dur: '13s', delay: '2.8s' },
                ] as Array<{ icon: any; top: string; left: string; size: number; anim: string; dur: string; delay: string }>).map((item, i) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                top: item.top,
                                left: item.left,
                                animation: `${item.anim} ${item.dur} ${item.delay} ease-in-out infinite`,
                                color: 'hsl(var(--primary))',
                                opacity: 0.22,
                                pointerEvents: 'none',
                            }}
                        >
                            <Icon
                                style={{
                                    width: item.size,
                                    height: item.size,
                                    strokeWidth: 1.4,
                                }}
                            />
                        </div>
                    );
                })}
            </div>

            <Head title={project?.name} />

            {children}
        </div>
    );
}
