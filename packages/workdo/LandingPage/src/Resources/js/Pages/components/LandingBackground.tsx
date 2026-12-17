import React from 'react';
import { hexToRgba } from './utils';

interface LandingBackgroundProps {
    colors?: {
        primary?: string;
        secondary?: string;
        accent?: string;
        bg_type?: string;
        bg_shape?: string;
        gradient_direction?: string;
    };
    isDark?: boolean;
    isPreview?: boolean;
}

export function getLandingBackgroundStyle(
    colors: LandingBackgroundProps['colors'] = {},
    isDark: boolean = false
): React.CSSProperties {
    const primaryColor = colors?.primary || '#10b77f';
    const secondaryColor = colors?.secondary || '#059669';
    const accentColor = colors?.accent || '#065f46';
    const isGradient = String(colors?.bg_type || '').toLowerCase() === 'gradient';
    const gradientDirection = colors?.gradient_direction || 'vertical';

    if (isGradient) {
        const direction =
            gradientDirection === 'horizontal'
                ? 'to right'
                : gradientDirection === 'diagonal'
                  ? 'to bottom right'
                  : 'to bottom';

        if (isDark) {
            return {
                background: `linear-gradient(${direction}, ${hexToRgba(primaryColor, 0.14)} 0%, ${hexToRgba(secondaryColor, 0.09)} 45%, ${hexToRgba(accentColor, 0.06)} 80%, rgba(9, 9, 11, 0.98) 100%)`,
                backgroundColor: '#09090b',
            };
        }
        return {
            background: `linear-gradient(${direction}, ${hexToRgba(primaryColor, 0.07)} 0%, ${hexToRgba(secondaryColor, 0.05)} 45%, ${hexToRgba(accentColor, 0.04)} 80%, #ffffff 100%)`,
            backgroundColor: '#ffffff',
        };
    }

    return isDark ? { backgroundColor: '#09090b' } : { backgroundColor: '#ffffff' };
}

export function LandingBackground({ colors = {}, isDark = false, isPreview = false }: LandingBackgroundProps) {
    const primaryColor = colors?.primary || '#10b77f';
    const secondaryColor = colors?.secondary || '#059669';
    const accentColor = colors?.accent || '#065f46';
    const isGradient = String(colors?.bg_type || '').toLowerCase() === 'gradient';
    const bgShape = String(colors?.bg_shape || 'none').toLowerCase().trim();
    const positionClass = isPreview ? 'absolute' : 'fixed';

    if (bgShape === 'none') return null;

    if (bgShape === 'square') {
        return (
            <div className={`${positionClass} inset-0 pointer-events-none overflow-hidden select-none z-0`} aria-hidden="true">
                <div
                    className="absolute -inset-10 text-gray-400/25 dark:text-zinc-500/15"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                        backgroundSize: '40px 40px',
                        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 80%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 80%)',
                        animation: 'global-bg-grid-drift 14s linear infinite',
                    }}
                />
                <div
                    className="absolute top-20 right-16 w-36 sm:w-56 h-36 sm:h-56 rounded-3xl border border-gray-400/20 dark:border-zinc-500/15"
                    style={{ animation: 'global-bg-float-slow 8s ease-in-out infinite' }}
                />
                <div
                    className="absolute bottom-24 left-16 w-28 sm:w-40 h-28 sm:h-40 rounded-2xl border border-dashed border-gray-400/25 dark:border-zinc-500/15"
                    style={{ animation: 'global-bg-float-reverse 9s ease-in-out infinite' }}
                />
            </div>
        );
    }

    if (bgShape === 'circle') {
        const circleSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="14" fill="none" stroke="${primaryColor}" stroke-opacity="${isDark ? '0.25' : '0.16'}" stroke-width="1.2"/>
            <circle cx="60" cy="60" r="28" fill="none" stroke="${primaryColor}" stroke-opacity="${isDark ? '0.20' : '0.12'}" stroke-width="1"/>
            <circle cx="60" cy="60" r="42" fill="none" stroke="${secondaryColor}" stroke-opacity="${isDark ? '0.16' : '0.10'}" stroke-width="1" stroke-dasharray="3 3"/>
            <circle cx="60" cy="60" r="56" fill="none" stroke="${primaryColor}" stroke-opacity="${isDark ? '0.12' : '0.07'}" stroke-width="0.8"/>
            <circle cx="60" cy="60" r="2.5" fill="${primaryColor}" fill-opacity="${isDark ? '0.45' : '0.3'}"/>
        </svg>`;
        const circleDataUrl = `url("data:image/svg+xml,${encodeURIComponent(circleSvg)}")`;

        return (
            <div className={`${positionClass} inset-0 pointer-events-none overflow-hidden select-none z-0`} aria-hidden="true">
                <div
                    className="absolute -inset-10"
                    style={{
                        backgroundImage: circleDataUrl,
                        backgroundSize: '120px 120px',
                        maskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black 50%, transparent 95%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black 50%, transparent 95%)',
                        animation: 'global-bg-circle-drift 18s linear infinite',
                    }}
                />
                <div
                    className="absolute top-12 right-6 sm:right-20 w-64 sm:w-96 h-64 sm:h-96 opacity-30 dark:opacity-20 pointer-events-none"
                    style={{ animation: 'global-bg-shape-rotate-slow 35s linear infinite' }}
                >
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                        <circle cx="100" cy="100" r="25" fill="none" stroke={primaryColor} strokeWidth="1.5" />
                        <circle cx="100" cy="100" r="50" fill="none" stroke={primaryColor} strokeWidth="1.2" />
                        <circle cx="100" cy="100" r="75" fill="none" stroke={secondaryColor} strokeWidth="1" strokeDasharray="5 5" />
                        <circle cx="100" cy="100" r="95" fill="none" stroke={primaryColor} strokeWidth="1" />
                        <circle cx="100" cy="100" r="4" fill={primaryColor} />
                    </svg>
                </div>
                <div
                    className="absolute top-1/2 left-6 sm:left-20 w-48 sm:w-72 h-48 sm:h-72 opacity-25 dark:opacity-15 pointer-events-none"
                    style={{ animation: 'global-bg-float-slow 8s ease-in-out infinite' }}
                >
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                        <circle cx="100" cy="100" r="30" fill="none" stroke={secondaryColor} strokeWidth="1.5" />
                        <circle cx="100" cy="100" r="60" fill="none" stroke={secondaryColor} strokeWidth="1.2" strokeDasharray="4 4" />
                        <circle cx="100" cy="100" r="90" fill="none" stroke={primaryColor} strokeWidth="1" />
                    </svg>
                </div>
                <div
                    className="absolute bottom-24 right-10 sm:right-28 w-36 sm:w-56 h-36 sm:h-56 opacity-25 dark:opacity-15 pointer-events-none"
                    style={{ animation: 'global-bg-float-reverse 9s ease-in-out infinite' }}
                >
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                        <circle cx="100" cy="100" r="35" fill="none" stroke={accentColor} strokeWidth="1.5" />
                        <circle cx="100" cy="100" r="75" fill="none" stroke={accentColor} strokeWidth="1" strokeDasharray="6 6" />
                    </svg>
                </div>
            </div>
        );
    }

    if (bgShape === 'pentagon') {
        const pentagonSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
            <polygon points="60,16 102,46 86,96 34,96 18,46" fill="none" stroke="${primaryColor}" stroke-opacity="${isDark ? '0.24' : '0.15'}" stroke-width="1.2"/>
            <polygon points="60,36 83,53 74,79 46,79 37,53" fill="${hexToRgba(primaryColor, isDark ? 0.05 : 0.03)}" stroke="${secondaryColor}" stroke-opacity="${isDark ? '0.18' : '0.10'}" stroke-width="1" stroke-dasharray="3 3"/>
            <circle cx="60" cy="60" r="2" fill="${primaryColor}" fill-opacity="${isDark ? '0.4' : '0.25'}"/>
        </svg>`;
        const pentagonDataUrl = `url("data:image/svg+xml,${encodeURIComponent(pentagonSvg)}")`;

        return (
            <div className={`${positionClass} inset-0 pointer-events-none overflow-hidden select-none z-0`} aria-hidden="true">
                <div
                    className="absolute -inset-10"
                    style={{
                        backgroundImage: pentagonDataUrl,
                        backgroundSize: '120px 120px',
                        maskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black 50%, transparent 95%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black 50%, transparent 95%)',
                        animation: 'global-bg-pentagon-drift 18s linear infinite',
                    }}
                />
                <div
                    className="absolute top-16 right-8 sm:right-24 w-56 sm:w-80 h-56 sm:h-80 opacity-30 dark:opacity-20 pointer-events-none"
                    style={{ animation: 'global-bg-shape-rotate-slow 32s linear infinite' }}
                >
                    <svg viewBox="0 0 120 120" className="w-full h-full">
                        <polygon points="60,10 108,45 90,102 30,102 12,45" fill="none" stroke={primaryColor} strokeWidth="1.5" />
                        <polygon points="60,30 89,51 78,86 42,86 31,51" fill={hexToRgba(primaryColor, isDark ? 0.08 : 0.04)} stroke={secondaryColor} strokeWidth="1.2" strokeDasharray="4 4" />
                    </svg>
                </div>
                <div
                    className="absolute top-1/2 left-6 sm:left-20 w-44 sm:w-64 h-44 sm:h-64 opacity-25 dark:opacity-15 pointer-events-none"
                    style={{ animation: 'global-bg-float-slow 8s ease-in-out infinite' }}
                >
                    <svg viewBox="0 0 120 120" className="w-full h-full">
                        <polygon points="60,10 108,45 90,102 30,102 12,45" fill="none" stroke={secondaryColor} strokeWidth="1.3" strokeDasharray="5 5" />
                        <polygon points="60,32 87,52 77,84 43,84 33,52" fill={hexToRgba(secondaryColor, isDark ? 0.08 : 0.04)} stroke={primaryColor} strokeWidth="1" />
                    </svg>
                </div>
                <div
                    className="absolute bottom-28 right-10 sm:right-28 w-36 sm:w-52 h-36 sm:h-52 opacity-25 dark:opacity-15 pointer-events-none"
                    style={{ animation: 'global-bg-float-reverse 10s ease-in-out infinite' }}
                >
                    <svg viewBox="0 0 120 120" className="w-full h-full">
                        <polygon points="60,10 108,45 90,102 30,102 12,45" fill="none" stroke={accentColor} strokeWidth="1.4" />
                    </svg>
                </div>
            </div>
        );
    }

    if (bgShape === 'strips') {
        return (
            <div className={`${positionClass} inset-0 pointer-events-none overflow-hidden select-none z-0`} aria-hidden="true">
                <div
                    className="absolute -inset-10 opacity-15 dark:opacity-10"
                    style={{
                        backgroundImage: `repeating-linear-gradient(45deg, ${primaryColor}, ${primaryColor} 2px, transparent 2px, transparent 32px)`,
                        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 80%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 80%)',
                    }}
                />
            </div>
        );
    }

    // 'dots'
    return (
        <div className={`${positionClass} inset-0 pointer-events-none overflow-hidden select-none z-0`} aria-hidden="true">
            <div
                className="absolute -inset-10"
                style={{
                    backgroundImage: `radial-gradient(${hexToRgba(primaryColor, isDark ? 0.30 : 0.24)} 1.5px, transparent 1.5px)`,
                    backgroundSize: '24px 24px',
                    maskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 45%, transparent 95%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 45%, transparent 95%)',
                    animation: 'global-bg-dots-drift 18s linear infinite',
                }}
            />
            <div
                className="absolute inset-0"
                style={{
                    background: `radial-gradient(ellipse 65% 45% at 50% 15%, ${hexToRgba(primaryColor, isDark ? 0.16 : 0.10)} 0%, transparent 75%)`,
                }}
            />
            {isGradient && (
                <div
                    className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] sm:w-[1100px] h-[500px] sm:h-[650px] opacity-20 blur-3xl rounded-full"
                    style={{
                        background: `radial-gradient(ellipse at center, ${primaryColor} 0%, transparent 70%)`,
                        animation: 'global-bg-glow-pulse 8s ease-in-out infinite',
                    }}
                />
            )}
        </div>
    );
}
