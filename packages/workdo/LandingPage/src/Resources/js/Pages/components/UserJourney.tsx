import React, { useEffect, useState } from 'react';
import {
    BarChart3,
    BookOpen,
    Briefcase,
    CheckCircle2,
    ClipboardCheck,
    FileSpreadsheet,
    FolderKanban,
    Layers,
    Package,
    Pause,
    Play,
    Receipt,
    RotateCcw,
    ScanBarcode,
    ShoppingCart,
    Sparkles,
    UserCheck,
    UserPlus,
    Users,
    Wallet,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { hexToRgba, useIsDark, useScrollAnimation } from './utils';
import { JourneySectionKey, JourneyStepData, USER_JOURNEY_DEFAULTS } from './userJourneyData';
import PosDeviceStage from './journeys/PosDeviceStage';
import AccountingFlowStage from './journeys/AccountingFlowStage';
import ProjectsFlowStage from './journeys/ProjectsFlowStage';
import OnboardingFlowStage from './journeys/OnboardingFlowStage';

interface UserJourneyProps {
    sectionKey: JourneySectionKey;
    settings?: any;
}

const STEP_ICONS: Record<JourneySectionKey, React.ComponentType<any>[]> = {
    accounting_journey: [Package, FileSpreadsheet, Wallet, BookOpen],
    pos_journey: [ScanBarcode, ShoppingCart, Receipt, BarChart3],
    projects_journey: [FolderKanban, Layers, ClipboardCheck, BarChart3],
    onboarding_journey: [Briefcase, Users, UserPlus, UserCheck],
};

export default function UserJourney({ sectionKey, settings }: UserJourneyProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const isDark = useIsDark(ref);

    const [isInView, setIsInView] = useState(false);
    const [isPageVisible, setIsPageVisible] = useState(
        () => typeof document === 'undefined' || document.visibilityState === 'visible'
    );
    const [activeStep, setActiveStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [subPhase, setSubPhase] = useState<0 | 1 | 2>(0);

    const defaults = USER_JOURNEY_DEFAULTS[sectionKey];
    const sectionData = settings?.config_sections?.sections?.[sectionKey] || {};

    const colors = settings?.config_sections?.colors || {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#065f46',
    };
    const primaryColor = colors.primary || '#10b77f';
    const secondaryColor = colors.secondary || primaryColor;
    const accentColor = colors.accent || primaryColor;
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const isSolid = bgType === 'solid';

    const badgeText = sectionData.badge_text || defaults.badge_text;
    const title = sectionData.title || defaults.title;
    const subtitle = sectionData.subtitle || defaults.subtitle;
    const steps: JourneyStepData[] =
        Array.isArray(sectionData.steps) && sectionData.steps.length > 0
            ? sectionData.steps
            : defaults.steps;

    const safeActive = activeStep < steps.length ? activeStep : 0;
    const isSectionActive = isInView && isPageVisible;
    const stepPalette = [primaryColor, secondaryColor, accentColor, primaryColor];
    const activeColor = isSolid ? primaryColor : stepPalette[safeActive % stepPalette.length];

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const target = ref.current;
        if (!target) return;

        if (target.closest('[data-landing-preview="true"]')) {
            setIsInView(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setIsInView(entry.isIntersecting),
            { threshold: 0.15 }
        );
        observer.observe(target);

        const handleVisibility = () => setIsPageVisible(document.visibilityState === 'visible');
        document.addEventListener('visibilitychange', handleVisibility);

        return () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', handleVisibility);
        };
    }, [ref]);

    useEffect(() => {
        setSubPhase(0);
        if (!isSectionActive || !isPlaying) return;

        const t1 = setTimeout(() => setSubPhase(1), 1100);
        const t2 = setTimeout(() => setSubPhase(2), 2500);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, [safeActive, isSectionActive, isPlaying]);

    useEffect(() => {
        if (!isSectionActive || !isPlaying || steps.length <= 1) return;
        const timer = setTimeout(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
        }, 4500);
        return () => clearTimeout(timer);
    }, [safeActive, isSectionActive, isPlaying, steps.length]);

    const isReversed = sectionKey === 'pos_journey' || sectionKey === 'onboarding_journey';
    const icons = STEP_ICONS[sectionKey];
    const headingColor = isDark ? '#f8fafc' : '#0f172a';
    const subtitleColor = isDark ? '#94a3b8' : '#475569';

    const renderFormattedTitle = (rawTitle: string) => {
        const words = rawTitle.trim().split(/\s+/);
        if (words.length <= 2) {
            return isSolid ? (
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
        const splitIndex = Math.max(1, words.length - 3);
        const startPart = words.slice(0, splitIndex).join(' ');
        const endPart = words.slice(splitIndex).join(' ');
        return (
            <>
                <span>{startPart} </span>
                {isSolid ? (
                    <span style={{ color: primaryColor }}>{endPart}</span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent"
                        style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                    >
                        {endPart}
                    </span>
                )}
            </>
        );
    };

    const journeyComponents = {
        pos_journey: PosDeviceStage,
        accounting_journey: AccountingFlowStage,
        projects_journey: ProjectsFlowStage,
        onboarding_journey: OnboardingFlowStage,
    };

    const JourneyComponent = journeyComponents[sectionKey];

    return (
        <section
            ref={ref}
            id={defaults.id}
            className="bg-transparent py-10 sm:py-12 lg:py-14 relative overflow-hidden select-none"
        >
            <style>{`
                @keyframes uj-progress-fill {
                    0% { width: 0%; }
                    100% { width: 100%; }
                }
            `}</style>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div
                    className={`text-center max-w-3xl mx-auto mb-8 lg:mb-10 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                >
                    <div
                        className="inline-flex items-center gap-2 mt-6 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4 border backdrop-blur-md"
                        style={{
                            backgroundColor: hexToRgba(primaryColor, isDark ? 0.14 : 0.08),
                            borderColor: hexToRgba(primaryColor, isDark ? 0.35 : 0.25),
                            color: primaryColor,
                        }}
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{t(badgeText)}</span>
                    </div>

                    <h2
                        className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight leading-[1.15]"
                        style={{ color: headingColor }}
                    >
                        {renderFormattedTitle(t(title))}
                    </h2>

                    <p className="text-base sm:text-lg leading-relaxed" style={{ color: subtitleColor }}>
                        {t(subtitle)}
                    </p>
                </div>

                {/* Main Stage */}
                {JourneyComponent ? (
                    <div
                        className={`transition-all duration-700 delay-150 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <JourneyComponent
                            primaryColor={primaryColor}
                            secondaryColor={secondaryColor}
                            isSolid={isSolid}
                            isDark={isDark}
                            isSectionActive={isSectionActive}
                        />
                    </div>
                ) : null}
            </div>
        </section>
    );
}
