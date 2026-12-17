import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Eye, Pause, Play, Sparkles, X } from 'lucide-react';
import { getImagePath } from '@/utils/helpers';
import { useTranslation } from 'react-i18next';
import { hexToRgba, useScrollAnimation } from './utils';

interface GalleryProps {
    settings?: any;
}

const GALLERY_VARIANTS = {
    gallery1: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed',
        layout: 'slider'
    },
    gallery2: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed',
        layout: 'grid'
    },
    gallery3: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed',
        layout: 'stacked'
    },
    gallery4: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed',
        layout: 'carousel'
    },
    gallery5: {
        section: 'bg-transparent py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-4 tracking-tight leading-[1.15]',
        subtitle: 'text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed',
        layout: 'lightbox'
    },
    gallery6: {
        section: 'bg-transparent relative overflow-visible select-none',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
        title: 'text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-gray-100 mb-3 tracking-tight leading-[1.15]',
        subtitle: 'text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed',
        layout: 'scroll'
    }
};

export default function Gallery({ settings }: GalleryProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.gallery || {};
    const variant = sectionData.variant || 'gallery1';
    const config = GALLERY_VARIANTS[variant as keyof typeof GALLERY_VARIANTS] || GALLERY_VARIANTS.gallery1;

    const title = sectionData.title || 'Gallery';
    const subtitle = sectionData.subtitle || 'Explore our product in action';
    const badgeLabel = sectionData.label || t('Gallery');
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const secondaryColor = colors.secondary || colors.primary;
    const accentColor = colors.accent || colors.primary;
    const cardColors = [colors.primary, secondaryColor, accentColor];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [carouselSlide, setCarouselSlide] = useState(0);
    const [isCarouselPaused, setIsCarouselPaused] = useState(false);
    const carouselRef = useRef<HTMLDivElement>(null);
    const scrollTrackRef = useRef<HTMLDivElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isInsidePreview, setIsInsidePreview] = useState(false);
    const [previewScrollIndex, setPreviewScrollIndex] = useState(0);

    const defaultImages = [
        'packages/workdo/LandingPage/src/Resources/assets/img/gallery1.jpeg',
        'packages/workdo/LandingPage/src/Resources/assets/img/gallery2.jpeg',
        'packages/workdo/LandingPage/src/Resources/assets/img/gallery3.jpeg',
        'packages/workdo/LandingPage/src/Resources/assets/img/gallery4.jpeg',
        'packages/workdo/LandingPage/src/Resources/assets/img/gallery5.jpeg',
        'packages/workdo/LandingPage/src/Resources/assets/img/gallery6.jpeg',
        'packages/workdo/LandingPage/src/Resources/assets/img/gallery7.jpeg'
    ];

    const galleryImages: string[] = (sectionData.images?.filter((img: string) => img) || []).length > 0
        ? sectionData.images.filter((img: string) => img)
        : defaultImages;

    const resolveSrc = (image?: string) => {
        if (!image) return '';
        return image.startsWith('http') ? image : getImagePath(image);
    };

    const safeIndex = galleryImages.length > 0 ? currentImageIndex % galleryImages.length : 0;

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
    };

    const previousImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    };

    useEffect(() => {
        if (config.layout !== 'slider' || galleryImages.length <= 1 || !isAutoPlaying || lightboxOpen) return;
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [config.layout, galleryImages.length, isAutoPlaying, lightboxOpen]);

    const scrollToCarouselIndex = (idx: number) => {
        const targetIdx = (idx + galleryImages.length) % galleryImages.length;
        setCarouselSlide(targetIdx);
        const container = carouselRef.current;
        if (!container) return;
        const card = container.children[targetIdx] as HTMLElement | undefined;
        if (card) {
            container.scrollTo({
                left: card.offsetLeft - container.offsetLeft,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        if (config.layout !== 'carousel' || !isVisible || galleryImages.length <= 1 || isCarouselPaused || lightboxOpen) return;
        const interval = setInterval(() => {
            setCarouselSlide((prev) => {
                const next = (prev + 1) % galleryImages.length;
                const container = carouselRef.current;
                const card = container?.children[next] as HTMLElement | undefined;
                if (container && card) {
                    container.scrollTo({
                        left: card.offsetLeft - container.offsetLeft,
                        behavior: 'smooth'
                    });
                }
                return next;
            });
        }, 3800);
        return () => clearInterval(interval);
    }, [config.layout, isVisible, galleryImages.length, isCarouselPaused, lightboxOpen]);

    useEffect(() => {
        if (config.layout !== 'scroll') return;
        const inPreview = Boolean(scrollTrackRef.current?.closest('[data-landing-preview="true"]'));
        setIsInsidePreview(inPreview);
        if (inPreview) return;

        let ticking = false;
        const updateProgress = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    if (scrollTrackRef.current) {
                        const rect = scrollTrackRef.current.getBoundingClientRect();
                        const totalDistance = scrollTrackRef.current.offsetHeight - window.innerHeight;
                        if (totalDistance > 0) {
                            const current = -rect.top;
                            const p = Math.min(1, Math.max(0, current / totalDistance));
                            setScrollProgress(p);
                        }
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress, { passive: true });
        updateProgress();
        return () => {
            window.removeEventListener('scroll', updateProgress);
            window.removeEventListener('resize', updateProgress);
        };
    }, [config.layout, galleryImages.length]);

    useEffect(() => {
        if (lightboxOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [lightboxOpen]);

    const renderSectionBadge = () => (
        <div className="flex justify-center mb-4">
            <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold border backdrop-blur-sm"
                style={{
                    backgroundColor: hexToRgba(colors.primary, 0.1),
                    borderColor: hexToRgba(colors.primary, 0.25),
                    color: colors.primary
                }}
            >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{badgeLabel}</span>
            </div>
        </div>
    );

    const renderFormattedTitle = () => {
        const words = title.trim().split(/\s+/);
        if (words.length <= 2) {
            return bgType === 'solid' ? (
                <span style={{ color: colors.primary }}>{title}</span>
            ) : (
                <span
                    className="bg-clip-text text-transparent"
                    style={{ backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${secondaryColor})` }}
                >
                    {title}
                </span>
            );
        }
        const splitIndex = Math.max(1, words.length - 2);
        const firstPart = words.slice(0, splitIndex).join(' ');
        const highlightPart = words.slice(splitIndex).join(' ');
        return (
            <>
                <span>{firstPart} </span>
                {bgType === 'solid' ? (
                    <span style={{ color: colors.primary }}>{highlightPart}</span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent"
                        style={{ backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${secondaryColor})` }}
                    >
                        {highlightPart}
                    </span>
                )}
            </>
        );
    };

    const renderEyeOverlay = () => (
        <span className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="w-11 h-11 rounded-full bg-white/95 dark:bg-zinc-900/95 text-gray-900 dark:text-white shadow-lg flex items-center justify-center transition-transform duration-300 scale-90 group-hover:scale-100">
                <Eye className="h-5 w-5" />
            </span>
        </span>
    );

    const renderSlider = () => (
        <div className="relative max-w-6xl mx-auto">
            <div className="flex items-center gap-3 sm:gap-5">
                {galleryImages.length > 1 && (
                    <button
                        type="button"
                        onClick={previousImage}
                        aria-label={t('Previous slide')}
                        className="hidden sm:inline-flex shrink-0 items-center justify-center p-3 rounded-full bg-white/95 dark:bg-zinc-900/95 hover:bg-white dark:hover:bg-zinc-800 text-gray-800 dark:text-gray-200 shadow-lg border border-gray-200/80 dark:border-zinc-700/80 transition-all duration-200 hover:scale-110 cursor-pointer"
                    >
                        <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                    </button>
                )}

                <div className="relative flex-1 min-w-0 rounded-2xl sm:rounded-3xl border border-gray-200/90 dark:border-zinc-800/90 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl overflow-hidden shadow-2xl">
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-gray-100 dark:bg-zinc-950">
                        <img
                            src={resolveSrc(galleryImages[safeIndex])}
                            alt={`Gallery image ${safeIndex + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="p-4 sm:p-5 border-t border-gray-200/70 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                            <span
                                className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                                style={{ backgroundColor: hexToRgba(colors.primary, 0.12), color: colors.primary }}
                            >
                                {safeIndex + 1} / {galleryImages.length}
                            </span>
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                {t('Preview')} {safeIndex + 1}
                            </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                            {galleryImages.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => setIsAutoPlaying((prev) => !prev)}
                                    aria-label={isAutoPlaying ? t('Pause') : t('Play')}
                                    className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 transition-colors cursor-pointer"
                                >
                                    {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                                </button>
                            )}
                            <div className="flex items-center gap-1.5">
                                {galleryImages.map((_, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => setCurrentImageIndex(index)}
                                        aria-label={`Slide ${index + 1}`}
                                        className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                            index === safeIndex ? 'w-7' : 'w-2.5 bg-gray-300 dark:bg-zinc-700 hover:bg-gray-400'
                                        }`}
                                        style={index === safeIndex ? { backgroundColor: colors.primary } : undefined}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {galleryImages.length > 1 && (
                    <button
                        type="button"
                        onClick={nextImage}
                        aria-label={t('Next slide')}
                        className="hidden sm:inline-flex shrink-0 items-center justify-center p-3 rounded-full bg-white/95 dark:bg-zinc-900/95 hover:bg-white dark:hover:bg-zinc-800 text-gray-800 dark:text-gray-200 shadow-lg border border-gray-200/80 dark:border-zinc-700/80 transition-all duration-200 hover:scale-110 cursor-pointer"
                    >
                        <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                    </button>
                )}
            </div>

            {galleryImages.length > 1 && (
                <div className="mt-6 flex items-center justify-center gap-2.5 sm:gap-3 overflow-x-auto py-2 px-2">
                    {galleryImages.map((img, idx) => {
                        const isActive = idx === safeIndex;
                        return (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setCurrentImageIndex(idx)}
                                className={`relative shrink-0 w-20 sm:w-28 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                                    isActive
                                        ? 'scale-105 shadow-md opacity-100'
                                        : 'border-transparent opacity-60 hover:opacity-95'
                                }`}
                                style={isActive ? { borderColor: colors.primary } : undefined}
                            >
                                <img src={resolveSrc(img)} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );

    const renderGrid = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {galleryImages.map((image, index) => {
                const itemColor = bgType === 'solid' ? colors.primary : cardColors[index % cardColors.length];
                return (
                    <div
                        key={index}
                        className="group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-gray-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 p-3.5 sm:p-4"
                    >
                        <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:rounded-2xl border border-gray-200/70 dark:border-zinc-800 bg-gray-100 dark:bg-zinc-800">
                            <img
                                src={resolveSrc(image)}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div
                            className="mt-3.5 h-1 w-10 group-hover:w-full rounded-full transition-all duration-500 ease-out"
                            style={{ backgroundColor: itemColor }}
                        />
                    </div>
                );
            })}
        </div>
    );

    const renderStacked = () => (
        <div className="relative max-w-4xl mx-auto space-y-8">
            {galleryImages.map((image, index) => {
                const itemColor = bgType === 'solid' ? colors.primary : cardColors[index % cardColors.length];
                return (
                    <div
                        key={index}
                        onClick={() => {
                            setCurrentImageIndex(index);
                            setLightboxOpen(true);
                        }}
                        className={`relative group cursor-pointer ${
                            index % 2 === 0 ? 'ml-0 mr-8 sm:mr-14 rtl:ml-8 sm:rtl:ml-14 rtl:mr-0' : 'ml-8 sm:ml-14 mr-0 rtl:ml-0 rtl:mr-8 sm:rtl:mr-14'
                        }`}
                    >
                        <div className="relative max-h-80 overflow-hidden rounded-2xl sm:rounded-3xl p-2.5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/80 dark:border-zinc-800/80 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5">
                            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl max-h-72">
                                <img
                                    src={resolveSrc(image)}
                                    alt={`Gallery image ${index + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                {renderEyeOverlay()}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );

    const renderCarousel = () => (
        <div
            className="relative"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
        >
            <div className="relative flex items-center gap-3 sm:gap-4">
                {galleryImages.length > 1 && (
                    <button
                        type="button"
                        onClick={() => scrollToCarouselIndex(carouselSlide - 1)}
                        aria-label={t('Previous slide')}
                        className="hidden sm:inline-flex shrink-0 items-center justify-center p-2.5 lg:p-3 rounded-full bg-white/95 dark:bg-zinc-900/95 hover:bg-white dark:hover:bg-zinc-800 text-gray-800 dark:text-gray-200 shadow-lg border border-gray-200/80 dark:border-zinc-700/80 transition-all duration-200 hover:scale-110 cursor-pointer z-10"
                    >
                        <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                    </button>
                )}

                <div
                    ref={carouselRef}
                    className="flex-1 min-w-0 flex gap-5 sm:gap-6 overflow-x-auto py-3 px-1 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                >
                    {galleryImages.map((image, index) => {
                        const itemColor = bgType === 'solid' ? colors.primary : cardColors[index % cardColors.length];
                        const isActive = (carouselSlide % galleryImages.length) === index;
                        return (
                            <div
                                key={index}
                                onClick={() => {
                                    setCurrentImageIndex(index);
                                    setLightboxOpen(true);
                                }}
                                className={`flex-shrink-0 w-[85%] sm:w-[360px] lg:w-[400px] relative overflow-hidden rounded-2xl sm:rounded-3xl p-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 snap-start group cursor-pointer ${
                                    isActive
                                        ? 'border-gray-300 dark:border-zinc-700 shadow-xl'
                                        : 'border-gray-200/80 dark:border-zinc-800/80'
                                }`}
                            >
                                <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:rounded-2xl bg-gray-100 dark:bg-zinc-800">
                                    <img
                                        src={resolveSrc(image)}
                                        alt={`Gallery image ${index + 1}`}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    {renderEyeOverlay()}
                                </div>
                                <div
                                    className={`mt-3 h-1 rounded-full transition-all duration-500 ease-out ${
                                        isActive ? 'w-full' : 'w-12 group-hover:w-full'
                                    }`}
                                    style={{ backgroundColor: itemColor }}
                                />
                            </div>
                        );
                    })}
                </div>

                {galleryImages.length > 1 && (
                    <button
                        type="button"
                        onClick={() => scrollToCarouselIndex(carouselSlide + 1)}
                        aria-label={t('Next slide')}
                        className="hidden sm:inline-flex shrink-0 items-center justify-center p-2.5 lg:p-3 rounded-full bg-white/95 dark:bg-zinc-900/95 hover:bg-white dark:hover:bg-zinc-800 text-gray-800 dark:text-gray-200 shadow-lg border border-gray-200/80 dark:border-zinc-700/80 transition-all duration-200 hover:scale-110 cursor-pointer z-10"
                    >
                        <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                    </button>
                )}
            </div>

            {galleryImages.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-5">
                    {galleryImages.map((_, index) => {
                        const isActive = (carouselSlide % galleryImages.length) === index;
                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => scrollToCarouselIndex(index)}
                                aria-label={`Slide ${index + 1}`}
                                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                    isActive ? 'w-7' : 'w-2.5 bg-gray-300 dark:bg-zinc-700 hover:bg-gray-400'
                                }`}
                                style={isActive ? { backgroundColor: colors.primary } : undefined}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );

    const renderLightbox = () => (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {galleryImages.map((image, index) => {
                const itemColor = bgType === 'solid' ? colors.primary : cardColors[index % cardColors.length];
                return (
                    <div
                        key={index}
                        className="group relative overflow-hidden rounded-2xl p-2.5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200/80 dark:border-zinc-800/80 hover:-translate-y-1.5"
                        onClick={() => {
                            setCurrentImageIndex(index);
                            setLightboxOpen(true);
                        }}
                    >
                        <div className="relative h-44 overflow-hidden rounded-xl">
                            <img
                                src={resolveSrc(image)}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {renderEyeOverlay()}
                        </div>
                        <div
                            className="mt-2.5 h-1 w-8 group-hover:w-full rounded-full transition-all duration-500 ease-out"
                            style={{ backgroundColor: itemColor }}
                        />
                    </div>
                );
            })}
        </div>
    );

    const renderLightboxModal = () => {
        if (!lightboxOpen) return null;
        return (
            <div
                className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6"
                onClick={() => setLightboxOpen(false)}
            >
                <div
                    className="relative max-w-5xl w-full bg-white dark:bg-zinc-900 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-zinc-800 overflow-hidden shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 dark:border-zinc-800">
                        <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                            {safeIndex + 1} / {galleryImages.length}
                        </span>
                        <button
                            type="button"
                            onClick={() => setLightboxOpen(false)}
                            className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                            aria-label="Close modal"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                    <div className="relative w-full min-h-[280px] max-h-[82vh] bg-gray-100 dark:bg-zinc-950 flex items-center justify-center p-4">
                        <img
                            src={resolveSrc(galleryImages[safeIndex])}
                            alt={`Gallery image ${safeIndex + 1}`}
                            className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-md"
                        />
                        {galleryImages.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={previousImage}
                                    className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full transition-transform hover:scale-110 cursor-pointer"
                                >
                                    <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                                </button>
                                <button
                                    type="button"
                                    onClick={nextImage}
                                    className="absolute right-4 rtl:right-auto rtl:left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full transition-transform hover:scale-110 cursor-pointer"
                                >
                                    <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    if (config.layout === 'scroll' && galleryImages.length > 0) {
        const totalIntervals = Math.max(1, galleryImages.length - 1);
        const currentStep = isInsidePreview ? previewScrollIndex : scrollProgress * totalIntervals;
        const activeScrollIndex = isInsidePreview
            ? Math.min(galleryImages.length - 1, Math.max(0, previewScrollIndex))
            : Math.min(galleryImages.length - 1, Math.max(0, Math.round(currentStep)));
        const activeItemColor = bgType === 'solid' ? colors.primary : cardColors[activeScrollIndex % cardColors.length];
        const DWELL_RATIO = 0.45;

        const handleScrollToCard = (targetIndex: number) => {
            if (isInsidePreview) {
                setPreviewScrollIndex(Math.min(galleryImages.length - 1, Math.max(0, targetIndex)));
                return;
            }
            if (!scrollTrackRef.current) return;
            const rect = scrollTrackRef.current.getBoundingClientRect();
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const trackTop = scrollTop + rect.top;
            const totalDistance = scrollTrackRef.current.offsetHeight - window.innerHeight;
            if (totalDistance <= 0) return;
            const targetProgress = Math.min(1, Math.max(0, targetIndex / totalIntervals));
            window.scrollTo({ top: trackTop + targetProgress * totalDistance + 2, behavior: 'smooth' });
        };

        return (
            <section
                id="gallery"
                ref={scrollTrackRef}
                className={config.section}
                style={{
                    height: !isInsidePreview && galleryImages.length > 1 ? `${Math.max(2, galleryImages.length * 1.4 + 0.5) * 100}vh` : 'auto'
                }}
            >
                <div
                    className={
                        isInsidePreview
                            ? 'w-full flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden'
                            : 'sticky top-0 h-screen w-full flex flex-col justify-between pt-12 sm:pt-16 pb-4 sm:pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden'
                    }
                >
                    <div className="text-center mb-3 sm:mb-4 shrink-0">
                        {renderSectionBadge()}
                        <h2 className={config.title}>{renderFormattedTitle()}</h2>
                        <p className={`${config.subtitle} max-w-2xl mx-auto line-clamp-1 sm:line-clamp-2`}>{subtitle}</p>
                    </div>

                    <div className="relative flex-1 w-full max-w-5xl mx-auto flex items-center justify-center min-h-0 py-2 sm:py-3">
                        <div
                            className="absolute -inset-6 sm:-inset-10 rounded-3xl opacity-50 transition-all duration-700 pointer-events-none blur-3xl -z-10"
                            style={{
                                background: `radial-gradient(circle at 50% 50%, ${hexToRgba(activeItemColor, 0.35)} 0%, transparent 70%)`
                            }}
                        />

                        <div className={isInsidePreview ? 'relative w-full h-[440px] flex items-center justify-center' : 'relative w-full h-full max-h-[64vh] sm:max-h-[70vh] flex items-center justify-center'}>
                            {galleryImages.map((img, index) => {
                                const itemColor = bgType === 'solid' ? colors.primary : cardColors[index % cardColors.length];
                                let cardTransform = 'translate3d(0, 0, 0) scale(1)';
                                let cardOpacity = 1;
                                let cardPointerEvents: 'auto' | 'none' = 'auto';

                                if (index === 0) {
                                    if (currentStep > DWELL_RATIO) {
                                        const t = Math.min(1, Math.max(0, (currentStep - DWELL_RATIO) / (1 - DWELL_RATIO)));
                                        const ease = 1 - Math.pow(1 - t, 3);
                                        cardTransform = `translate3d(0, ${-ease * 18}px, 0) scale(${1 - ease * 0.05})`;
                                        cardOpacity = 1 - ease * 0.35;
                                        cardPointerEvents = currentStep >= 1 ? 'none' : 'auto';
                                    }
                                } else {
                                    const enterStart = index - 1 + DWELL_RATIO;
                                    const enterEnd = index;
                                    if (currentStep < enterStart) {
                                        cardTransform = 'translate3d(0, 105vh, 0) scale(0.98)';
                                        cardOpacity = 0;
                                        cardPointerEvents = 'none';
                                    } else if (currentStep < enterEnd) {
                                        const t = Math.min(1, Math.max(0, (currentStep - enterStart) / (enterEnd - enterStart)));
                                        const ease = 1 - Math.pow(1 - t, 3);
                                        cardTransform = `translate3d(0, ${(1 - ease) * 105}vh, 0) scale(${0.96 + ease * 0.04})`;
                                        cardOpacity = Math.min(1, t * 1.5);
                                    } else if (currentStep >= index + DWELL_RATIO) {
                                        const t = Math.min(1, Math.max(0, (currentStep - (index + DWELL_RATIO)) / (1 - DWELL_RATIO)));
                                        const ease = 1 - Math.pow(1 - t, 3);
                                        cardTransform = `translate3d(0, ${-ease * 18}px, 0) scale(${1 - ease * 0.05})`;
                                        cardOpacity = 1 - ease * 0.35;
                                        cardPointerEvents = currentStep >= index + 1 ? 'none' : 'auto';
                                    }
                                }

                                return (
                                    <div
                                        key={index}
                                        className="absolute inset-0 flex flex-col rounded-2xl sm:rounded-3xl border border-gray-200/90 dark:border-zinc-800/90 bg-white/98 dark:bg-zinc-900/98 overflow-hidden shadow-2xl"
                                        style={{
                                            transform: cardTransform,
                                            opacity: cardOpacity,
                                            pointerEvents: cardPointerEvents,
                                            zIndex: 10 + index,
                                            willChange: 'transform, opacity'
                                        }}
                                    >
                                        <div className="relative flex-1 min-h-0 overflow-hidden bg-gray-100 dark:bg-zinc-950">
                                            <img
                                                src={resolveSrc(img)}
                                                alt={`Gallery image ${index + 1}`}
                                                className="w-full h-full object-cover object-top"
                                            />
                                        </div>
                                        <div className="p-4 sm:p-5 bg-white dark:bg-zinc-900 border-t border-gray-200/80 dark:border-zinc-800 flex items-center justify-between gap-4 shrink-0">
                                            <div className="flex items-center gap-2.5">
                                                <span className="w-2.5 h-2.5 rounded-full inline-block shrink-0" style={{ backgroundColor: itemColor }} />
                                                <span className="text-sm sm:text-base font-bold text-gray-900 dark:text-gray-100">
                                                    {t('Preview')} {index + 1}
                                                </span>
                                            </div>
                                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                                                {index + 1} / {galleryImages.length}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {galleryImages.length > 1 && (
                        <div className="flex justify-center pt-2 shrink-0">
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/95 dark:bg-zinc-900/95 border border-gray-200/80 dark:border-zinc-800 shadow-lg backdrop-blur-md">
                                <button
                                    type="button"
                                    onClick={() => handleScrollToCard(Math.max(0, activeScrollIndex - 1))}
                                    disabled={activeScrollIndex === 0}
                                    className="p-1 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                                >
                                    <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                                </button>
                                <div className="flex items-center gap-1.5">
                                    {galleryImages.map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => handleScrollToCard(i)}
                                            className={`rounded-full transition-all duration-300 cursor-pointer ${
                                                i === activeScrollIndex ? 'w-7 h-2' : 'w-2 h-2 bg-gray-300 dark:bg-zinc-700'
                                            }`}
                                            style={i === activeScrollIndex ? { backgroundColor: colors.primary } : undefined}
                                        />
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleScrollToCard(Math.min(galleryImages.length - 1, activeScrollIndex + 1))}
                                    disabled={activeScrollIndex === galleryImages.length - 1}
                                    className="p-1 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                                >
                                    <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                {renderLightboxModal()}
            </section>
        );
    }

    const renderGalleryContent = () => {
        switch (config.layout) {
            case 'grid':
                return renderGrid();
            case 'stacked':
                return renderStacked();
            case 'carousel':
                return renderCarousel();
            case 'lightbox':
                return renderLightbox();
            default:
                return renderSlider();
        }
    };

    return (
        <section id="gallery" ref={ref} className={config.section}>
            <div
                className={`${config.container} transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
            >
                <div className="text-center mb-12 sm:mb-14">
                    {renderSectionBadge()}
                    <h2 className={config.title}>{renderFormattedTitle()}</h2>
                    <p className={`${config.subtitle} max-w-2xl mx-auto`}>{subtitle}</p>
                </div>

                {renderGalleryContent()}
            </div>
            {renderLightboxModal()}
        </section>
    );
}
