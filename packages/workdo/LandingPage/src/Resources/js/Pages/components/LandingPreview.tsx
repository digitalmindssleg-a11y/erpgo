import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { getAdminSetting } from '@/utils/helpers';
import Header from './Header';
import Hero from './Hero';
import Stats from './Stats';
import Features from './Features';
import Modules from './Modules';
import UserJourney from './UserJourney';
import Benefits from './Benefits';
import About from './About';
import Gallery from './Gallery';
import Team from './Team';
import Testimonials from './Testimonials';
import Faq from './Faq';
import Contact from './Contact';
import CTA from './CTA';
import Footer from './Footer';
import { LandingBackground, getLandingBackgroundStyle } from './LandingBackground';
import { resolveSectionOrder } from './utils';

interface LandingPreviewProps {
  settings?: any;
  previewDevice?: 'desktop' | 'mobile';
}

export function LandingPreview({ settings, previewDevice }: LandingPreviewProps) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [iframeMount, setIframeMount] = useState<HTMLElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(340);
  const [contentHeight, setContentHeight] = useState(800);

  const isSectionVisible = (key: string) => {
    return settings?.config_sections?.section_visibility?.[key] !== false;
  };

  const sectionOrder: string[] = resolveSectionOrder(settings?.config_sections?.section_order);

  const colors = settings?.config_sections?.colors || {
    primary: '#10b77f',
    secondary: '#059669',
    accent: '#065f46',
  };

  const getThemeState = () => {
    if (typeof document === 'undefined') {
      return {
        isDark: getAdminSetting('themeMode') === 'dark',
        dir: 'ltr' as 'ltr' | 'rtl',
      };
    }
    const root = document.documentElement;
    const isDarkMode =
      document.body.classList.contains('dark') ||
      root.classList.contains('dark') ||
      root.getAttribute('data-theme') === 'dark' ||
      getAdminSetting('themeMode') === 'dark';
    const currentDir = (root.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr') as 'ltr' | 'rtl';
    return { isDark: isDarkMode, dir: currentDir };
  };

  const [themeState, setThemeState] = useState(getThemeState);
  const { isDark, dir } = themeState;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncTheme = () => setThemeState(getThemeState());
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'dir'],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  const [windowWidth, setWindowWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobilePreview = previewDevice ? previewDevice === 'mobile' : containerWidth < 310;
  const virtualWidth = isMobilePreview ? 375 : 1280;
  const scale = Math.min(1, containerWidth / virtualWidth);
  const useIframe = isMobilePreview ? windowWidth >= 768 : windowWidth < 1024;

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    let debounceTimer: number | null = null;
    const updateDimensions = () => {
      if (container.clientWidth > 0) {
        const nextWidth = container.clientWidth;
        setContainerWidth((prev) => (Math.abs(prev - nextWidth) > 1 ? nextWidth : prev));
      }
      if (content && content.scrollHeight > 0) {
        const nextHeight = content.scrollHeight;
        const threshold = useIframe ? 40 : 12;
        setContentHeight((prev) => (Math.abs(prev - nextHeight) > threshold ? nextHeight : prev));
      }
    };

    const scheduleUpdate = () => {
      if (debounceTimer) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(updateDimensions, useIframe ? 250 : 80);
    };

    updateDimensions();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(container);
    if (content) {
      observer.observe(content);
    }
    return () => {
      if (debounceTimer) window.clearTimeout(debounceTimer);
      observer.disconnect();
    };
  }, [previewDevice, iframeMount, useIframe]);

  const setupIframe = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const doc = iframe.contentDocument;
    if (!doc || !doc.head || !doc.documentElement || !doc.body) return;

    if (!doc.head.querySelector('[data-preview-styles="true"]')) {
      const marker = doc.createElement('meta');
      marker.setAttribute('data-preview-styles', 'true');
      doc.head.appendChild(marker);

      document.querySelectorAll('link[rel="stylesheet"], style').forEach((node) => {
        const cloned = node.cloneNode(true) as HTMLElement;
        if (cloned.tagName === 'LINK') {
          cloned.addEventListener('load', () => {
            if (contentRef.current && contentRef.current.scrollHeight > 0) {
              setContentHeight(contentRef.current.scrollHeight);
            }
          });
        }
        doc.head.appendChild(cloned);
      });
    }

    doc.documentElement.dir = dir;
    doc.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    doc.documentElement.classList.toggle('dark', isDark);
    doc.documentElement.style.overflow = 'hidden';
    doc.body.style.margin = '0';
    doc.body.style.padding = '0';
    doc.body.style.overflow = 'hidden';

    let mount = doc.getElementById('landing-preview-root');
    if (!mount) {
      mount = doc.createElement('div');
      mount.id = 'landing-preview-root';
      doc.body.appendChild(mount);
    }
    setIframeMount(mount);
  };

  useEffect(() => {
    if (!useIframe) {
      setIframeMount(null);
      return;
    }
    const iframe = iframeRef.current;
    if (!iframe) return;

    if (iframe.contentDocument?.readyState === 'complete' && iframe.contentDocument?.getElementById('landing-preview-root')) {
      setupIframe();
    }
  }, [useIframe]);

  useEffect(() => {
    const doc = iframeRef.current?.contentDocument;
    if (!useIframe || !doc || !doc.documentElement) return;
    doc.documentElement.dir = dir;
    doc.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    doc.documentElement.classList.toggle('dark', isDark);
  }, [isDark, dir, iframeMount, useIframe]);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content || typeof window === 'undefined') return;

    let scrollParent: HTMLElement | null = container.parentElement;
    while (scrollParent && scrollParent !== document.body) {
      const style = window.getComputedStyle(scrollParent);
      if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
        break;
      }
      scrollParent = scrollParent.parentElement;
    }
    if (scrollParent === document.body) {
      scrollParent = null;
    }

    const updateStickyOffset = () => {
      const containerRect = container.getBoundingClientRect();
      const parentRect = scrollParent ? scrollParent.getBoundingClientRect() : null;
      const visibleTop = parentRect ? Math.max(parentRect.top, 0) : 0;
      const rawOffset = Math.max(0, visibleTop - containerRect.top);
      const virtualOffset = scale > 0 ? rawOffset / scale : 0;
      const clampedOffset = Math.min(virtualOffset, Math.max(0, contentHeight - 120));
      content.style.setProperty('--preview-sticky-top', `${clampedOffset}px`);
      content.setAttribute('data-preview-scrolled', clampedOffset > 16 ? 'true' : 'false');
    };

    updateStickyOffset();
    scrollParent?.addEventListener('scroll', updateStickyOffset, { passive: true });
    window.addEventListener('scroll', updateStickyOffset, { passive: true });
    window.addEventListener('resize', updateStickyOffset, { passive: true });

    return () => {
      scrollParent?.removeEventListener('scroll', updateStickyOffset);
      window.removeEventListener('scroll', updateStickyOffset);
      window.removeEventListener('resize', updateStickyOffset);
    };
  }, [scale, contentHeight, iframeMount]);

  const renderSection = (sectionKey: string) => {
    if (!isSectionVisible(sectionKey)) return null;

    switch (sectionKey) {
      case 'header':
        return <Header key={sectionKey} settings={settings} />;
      case 'hero':
        return <Hero key={sectionKey} settings={settings} />;
      case 'stats':
        return <Stats key={sectionKey} settings={settings} />;
      case 'features':
        return <Features key={sectionKey} settings={settings} />;
      case 'modules':
        return <Modules key={sectionKey} settings={settings} />;
      case 'accounting_journey':
      case 'pos_journey':
      case 'projects_journey':
      case 'onboarding_journey':
        return <UserJourney key={sectionKey} sectionKey={sectionKey} settings={settings} />;
      case 'benefits':
        return <Benefits key={sectionKey} settings={settings} />;
      case 'about':
        return <About key={sectionKey} settings={settings} />;
      case 'gallery':
        return <Gallery key={sectionKey} settings={settings} />;
      case 'team':
        return <Team key={sectionKey} settings={settings} />;
      case 'testimonials':
        return <Testimonials key={sectionKey} settings={settings} />;
      case 'faq':
        return <Faq key={sectionKey} settings={settings} />;
      case 'contact':
        return <Contact key={sectionKey} settings={settings} />;
      case 'cta':
        return <CTA key={sectionKey} settings={settings} />;
      case 'footer':
        return <Footer key={sectionKey} settings={settings} />;
      default:
        return null;
    }
  };

  const previewCanvas = (
    <div
      className={isDark ? 'dark' : ''}
      data-theme={isDark ? 'dark' : 'light'}
      style={{ colorScheme: isDark ? 'dark' : 'light' }}
    >
      <div
        ref={contentRef}
        data-landing-preview="true"
        data-preview-device={isMobilePreview ? 'mobile' : 'desktop'}
        dir={dir}
        className="relative origin-top-left rtl:origin-top-right overflow-hidden"
        style={{
          width: useIframe ? '100%' : `${virtualWidth}px`,
          transform: useIframe ? undefined : `scale(${scale})`,
          ...getLandingBackgroundStyle(colors, isDark),
          '--theme-color': colors.primary,
          '--primary': colors.primary,
          '--secondary': colors.secondary,
          '--accent': colors.accent,
        } as React.CSSProperties}
        onClickCapture={(e) => {
          const target = e.target as HTMLElement;
          if (target.closest('a')) {
            e.preventDefault();
          }
        }}
      >
        <style>{`
          @keyframes global-bg-glow-pulse {
            0%, 100% { opacity: 0.22; transform: scale(1); }
            50% { opacity: 0.45; transform: scale(1.06); }
          }
          @keyframes global-bg-grid-drift {
            0% { background-position: 0px 0px; }
            100% { background-position: 40px 40px; }
          }
          @keyframes global-bg-circle-drift {
            0% { background-position: 0px 0px; }
            100% { background-position: 120px 120px; }
          }
          @keyframes global-bg-pentagon-drift {
            0% { background-position: 0px 0px; }
            100% { background-position: 120px 120px; }
          }
          @keyframes global-bg-dots-drift {
            0% { background-position: 0px 0px; }
            100% { background-position: 24px 24px; }
          }
          @keyframes global-bg-shape-rotate-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes global-bg-float-slow {
            0%, 100% { transform: translateY(0px) rotate(-8deg); }
            50% { transform: translateY(-16px) rotate(-4deg); }
          }
          @keyframes global-bg-float-reverse {
            0%, 100% { transform: translateY(0px) rotate(45deg); }
            50% { transform: translateY(14px) rotate(40deg); }
          }
        `}</style>
        <LandingBackground colors={colors} isDark={isDark} isPreview />
        <div className="relative z-10 w-full">
          {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative overflow-hidden bg-white dark:bg-zinc-950">
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden"
        style={{ height: `${Math.max(240, Math.ceil(contentHeight * scale))}px` }}
      >
        {useIframe ? (
          <>
            <iframe
              ref={iframeRef}
              title={t('Live Preview')}
              scrolling="no"
              srcDoc="<!doctype html><html><head></head><body><div id='landing-preview-root'></div></body></html>"
              onLoad={setupIframe}
              className="border-0 block origin-top-left rtl:origin-top-right"
              style={{
                width: `${virtualWidth}px`,
                height: `${contentHeight}px`,
                transform: `scale(${scale})`,
                backgroundColor: isDark ? '#09090b' : '#ffffff',
              }}
            />
            {iframeMount && createPortal(previewCanvas, iframeMount)}
          </>
        ) : (
          previewCanvas
        )}
      </div>

      <div className="relative z-10 bg-gray-50/90 dark:bg-zinc-900/90 px-3 py-2 border-t border-border/60">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>
            {sectionOrder.filter((key) => isSectionVisible(key)).length} {t('sections active')}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span>{t('Live')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
