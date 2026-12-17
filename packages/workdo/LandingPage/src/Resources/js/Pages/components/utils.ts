import { useEffect, useRef, useState, RefObject } from 'react';
import { usePage } from '@inertiajs/react';

/**
 * Convert a hex/rgb/rgba color string to rgba with the given alpha.
 */
export function hexToRgba(color: string, alpha: number): string {
    if (!color) return `rgba(16, 183, 127, ${alpha})`;
    if (color.startsWith('rgba')) {
        return color.replace(/[\d.]+\)$/g, `${alpha})`);
    }
    if (color.startsWith('rgb(')) {
        return color.replace('rgb(', 'rgba(').replace(')', `, ${alpha})`);
    }
    if (color.startsWith('#')) {
        let c = color.substring(1).trim();
        if (c.length === 3) {
            c = c.split('').map((x) => x + x).join('');
        }
        if (c.length === 6) {
            const num = parseInt(c, 16);
            if (!isNaN(num)) {
                return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
            }
        }
    }
    return color;
}

/**
 * Lightweight IntersectionObserver hook for smooth section scroll-reveal animations.
 */
export function useScrollAnimation(threshold: number = 0.08) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node || typeof IntersectionObserver === 'undefined' || node.closest('[data-landing-preview="true"]')) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [threshold]);

    return { ref, isVisible };
}

export const DEFAULT_SECTION_ORDER = [
    'header',
    'hero',
    'stats',
    'features',
    'modules',
    'accounting_journey',
    'pos_journey',
    'projects_journey',
    'onboarding_journey',
    'benefits',
    'about',
    'gallery',
    'team',
    'testimonials',
    'faq',
    'contact',
    'cta',
    'footer',
];

/**
 * Merge a saved section order with DEFAULT_SECTION_ORDER, keeping saved order
 * for known sections and inserting any missing default sections before CTA/Footer.
 */
export function resolveSectionOrder(savedOrder?: string[]): string[] {
    if (!Array.isArray(savedOrder) || savedOrder.length === 0) {
        return [...DEFAULT_SECTION_ORDER];
    }
    const existing = savedOrder.filter((key) => DEFAULT_SECTION_ORDER.includes(key));
    const missing = DEFAULT_SECTION_ORDER.filter((key) => !existing.includes(key));
    if (missing.length === 0) return existing;

    const ctaIdx = existing.indexOf('cta');
    const footerIdx = existing.indexOf('footer');
    const insertIdx = ctaIdx >= 0 ? ctaIdx : footerIdx >= 0 ? footerIdx : existing.length;

    const merged = [...existing];
    merged.splice(insertIdx, 0, ...missing);
    return merged;
}

/**
 * Reactive dark mode detector supporting root document, BrandProvider container,
 * LandingPreview iframe/canvas, and admin themeMode setting.
 */
export function useIsDark(ref?: RefObject<HTMLElement | null>): boolean {
    const page = usePage();
    const isAdminDark = (page?.props as any)?.adminAllSetting?.themeMode === 'dark';

    const computeDark = () => {
        if (typeof document === 'undefined') {
            return isAdminDark;
        }
        return (
            document.documentElement.classList.contains('dark') ||
            document.documentElement.getAttribute('data-theme') === 'dark' ||
            Boolean(ref?.current?.closest('.dark, [data-theme="dark"]')) ||
            isAdminDark
        );
    };

    const [isDark, setIsDark] = useState(computeDark);

    useEffect(() => {
        if (typeof document === 'undefined') return;
        const sync = () => setIsDark(computeDark());
        sync();

        const observer = new MutationObserver(sync);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class', 'data-theme'],
        });

        const themedAncestor = ref?.current?.closest('[data-theme], [data-landing-preview="true"]');
        if (themedAncestor && themedAncestor !== document.documentElement) {
            observer.observe(themedAncestor, {
                attributes: true,
                attributeFilter: ['class', 'data-theme'],
            });
        }

        return () => observer.disconnect();
    }, [isAdminDark]);

    return isDark;
}
