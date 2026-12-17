import React from 'react';
import { useForm } from '@inertiajs/react';
import { Mail, Phone, MapPin, Send, HelpCircle, MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { hexToRgba, useIsDark, useScrollAnimation } from './utils';

interface ContactProps {
    settings?: any;
}

export default function Contact({ settings }: ContactProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const isDark = useIsDark(ref);
    const sectionData = settings?.config_sections?.sections?.contact || {};

    const colors = settings?.config_sections?.colors || {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#065f46',
    };
    const primaryColor = colors.primary || '#10b77f';
    const secondaryColor = colors.secondary || primaryColor;
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';
    const isSolid = bgType === 'solid';

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('landing.contact'), {
            preserveScroll: true,
            onSuccess: (page: any) => {
                reset();
                const successMessage =
                    page?.props?.flash?.success ||
                    t('Thank you for your message. We will get back to you soon!');
                toast.success(t(successMessage));
            },
            onError: (errs: any) => {
                const errorMessage = Object.values(errs || {}).join(', ');
                toast.error(errorMessage || t('Failed to send message. Please try again.'));
            },
        });
    };

    const contactInfo = [
        {
            icon: Mail,
            title: t('Email Us'),
            content: settings?.contact_email || 'support@erpgosaas.com',
            href: `mailto:${settings?.contact_email || 'support@erpgosaas.com'}`,
        },
        {
            icon: Phone,
            title: t('Call Us'),
            content: settings?.contact_phone || '+1 (555) 123-4567',
            href: `tel:${settings?.contact_phone || '+15551234567'}`,
        },
        {
            icon: MapPin,
            title: t('Visit Us'),
            content: settings?.contact_address || '123 Business Ave, City, State 12345',
            href: undefined,
        },
    ].filter((info) => info.content);

    const renderFormattedTitle = (rawTitle?: string) => {
        const defaultTitle = t('Get in Touch');
        const titleText = rawTitle || defaultTitle;
        const words = titleText.trim().split(' ');

        if (words.length <= 2) {
            return isSolid ? (
                <span style={{ color: primaryColor }} className="inline-block">
                    {titleText}
                </span>
            ) : (
                <span
                    className="bg-clip-text text-transparent inline-block"
                    style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                >
                    {titleText}
                </span>
            );
        }

        const splitIndex = Math.max(1, words.length - 2);
        const startPart = words.slice(0, splitIndex).join(' ');
        const highlightPart = words.slice(splitIndex).join(' ');

        return (
            <>
                <span>{startPart} </span>
                {isSolid ? (
                    <span style={{ color: primaryColor }} className="inline-block">
                        {highlightPart}
                    </span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent inline-block"
                        style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                    >
                        {highlightPart}
                    </span>
                )}
            </>
        );
    };

    return (
        <section
            id="contact"
            ref={ref}
            className="relative py-16 sm:py-20 lg:py-24 select-none bg-transparent overflow-hidden"
        >
            <style>{`
                .contact-cta-btn,
                .contact-cta-btn:hover,
                .contact-cta-btn:focus,
                .contact-cta-btn:active,
                .contact-cta-btn:visited {
                    color: #ffffff !important;
                }
                .contact-cta-btn:hover {
                    filter: brightness(0.92);
                }
            `}</style>

            {!isSolid && (
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[350px] sm:h-[450px] rounded-full pointer-events-none blur-3xl opacity-20 dark:opacity-10 -z-10"
                    style={{
                        background: `radial-gradient(circle at 50% 50%, ${hexToRgba(primaryColor, 0.35)} 0%, transparent 70%)`,
                    }}
                />
            )}

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                    className={`text-center mb-12 sm:mb-16 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                >
                    <div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4 backdrop-blur-md border shadow-2xs"
                        style={{
                            backgroundColor: hexToRgba(primaryColor, isDark ? 0.16 : 0.08),
                            borderColor: hexToRgba(primaryColor, isDark ? 0.35 : 0.25),
                            color: primaryColor,
                        }}
                    >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{sectionData?.badge_text || t('Contact Us')}</span>
                    </div>

                    <h2
                        className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] mb-4 text-gray-900 dark:text-gray-100 transition-all duration-700 delay-100 ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                    >
                        {renderFormattedTitle(sectionData?.title)}
                    </h2>

                    <p
                        className={`text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed font-normal transition-all duration-700 delay-200 ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                    >
                        {sectionData?.subtitle ||
                            t(
                                "Have questions about ERPGo SaaS? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
                            )}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
                    {/* Contact Form Card */}
                    <div
                        className={`lg:col-span-7 relative overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10 border backdrop-blur-xl shadow-xl transition-all duration-700 delay-200 ease-out ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                        style={{
                            borderColor: hexToRgba(primaryColor, 0.28),
                            backgroundColor: isDark ? 'rgba(24, 24, 27, 0.9)' : 'rgba(255, 255, 255, 0.96)',
                            boxShadow: `0 20px 50px -15px ${hexToRgba(primaryColor, 0.16)}`,
                        }}
                    >
                        <div
                            className="pointer-events-none absolute inset-x-0 top-0 h-1"
                            style={{
                                background: isSolid
                                    ? primaryColor
                                    : `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                            }}
                        />

                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                            {sectionData?.form_title || t('Send us a Message')}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" role="form" aria-label={t('Contact form')}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label
                                        htmlFor="contact_form_name"
                                        className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
                                    >
                                        {t('Full Name')} <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="contact_form_name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border bg-white/80 dark:bg-zinc-900/80 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none transition-all duration-200 border-gray-200 dark:border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                        placeholder={t('Your full name')}
                                        required
                                        disabled={processing}
                                        onFocus={(e) => (e.currentTarget.style.borderColor = primaryColor)}
                                        onBlur={(e) => (e.currentTarget.style.borderColor = '')}
                                    />
                                    {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact_form_email"
                                        className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
                                    >
                                        {t('Email Address')} <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="contact_form_email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border bg-white/80 dark:bg-zinc-900/80 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none transition-all duration-200 border-gray-200 dark:border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                        placeholder={t('your@email.com')}
                                        required
                                        disabled={processing}
                                        onFocus={(e) => (e.currentTarget.style.borderColor = primaryColor)}
                                        onBlur={(e) => (e.currentTarget.style.borderColor = '')}
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact_form_subject"
                                    className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
                                >
                                    {t('Subject')} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="contact_form_subject"
                                    value={data.subject}
                                    onChange={(e) => setData('subject', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border bg-white/80 dark:bg-zinc-900/80 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none transition-all duration-200 border-gray-200 dark:border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                    placeholder={t("What's this about?")}
                                    required
                                    disabled={processing}
                                    onFocus={(e) => (e.currentTarget.style.borderColor = primaryColor)}
                                    onBlur={(e) => (e.currentTarget.style.borderColor = '')}
                                />
                                {errors.subject && <p className="text-red-500 text-xs mt-1 font-medium">{errors.subject}</p>}
                            </div>

                            <div>
                                <label
                                    htmlFor="contact_form_message"
                                    className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
                                >
                                    {t('Message')} <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    id="contact_form_message"
                                    rows={5}
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border bg-white/80 dark:bg-zinc-900/80 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none transition-all duration-200 border-gray-200 dark:border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed resize-none text-sm"
                                    placeholder={t('Tell us more about your inquiry...')}
                                    required
                                    disabled={processing}
                                    onFocus={(e) => (e.currentTarget.style.borderColor = primaryColor)}
                                    onBlur={(e) => (e.currentTarget.style.borderColor = '')}
                                />
                                {errors.message && <p className="text-red-500 text-xs mt-1 font-medium">{errors.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="contact-cta-btn group w-full py-3.5 sm:py-4 px-8 rounded-xl font-bold text-sm sm:text-base text-white shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 !text-white hover:!text-white"
                                style={{
                                    background: isSolid
                                        ? primaryColor
                                        : `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                                    backgroundColor: primaryColor,
                                    color: '#ffffff',
                                }}
                                aria-label={processing ? t('Sending message') : t('Send contact message')}
                            >
                                {processing ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        <span>{t('Sending...')}</span>
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                                        <span>{t('Send Message')}</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Contact Info & Details Column */}
                    <div
                        className={`lg:col-span-5 space-y-6 transition-all duration-700 delay-300 ease-out ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                    >
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                                {sectionData?.info_title || t('Contact Information')}
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                                {sectionData?.info_description ||
                                    t(
                                        "We're here to help and answer any questions you might have about ERPGo SaaS. We look forward to hearing from you."
                                    )}
                            </p>
                        </div>

                        <div className="space-y-3.5">
                            {contactInfo.map((info, index) => {
                                const IconComponent = info.icon;
                                return (
                                    <div
                                        key={index}
                                        className="group flex items-start gap-4 p-4 sm:p-5 rounded-2xl border backdrop-blur-xl transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                                        style={{
                                            borderColor: hexToRgba(primaryColor, 0.22),
                                            backgroundColor: isDark
                                                ? 'rgba(24, 24, 27, 0.7)'
                                                : hexToRgba(primaryColor, 0.03),
                                        }}
                                    >
                                        <div
                                            className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                                            style={{
                                                backgroundColor: hexToRgba(primaryColor, 0.12),
                                                color: primaryColor,
                                            }}
                                        >
                                            <IconComponent className="w-5 h-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-100 mb-0.5">
                                                {info.title}
                                            </h4>
                                            {info.href ? (
                                                <a
                                                    href={info.href}
                                                    className="text-sm sm:text-base font-semibold hover:underline break-words transition-colors"
                                                    style={{ color: primaryColor }}
                                                >
                                                    {info.content}
                                                </a>
                                            ) : (
                                                <p className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300 break-words">
                                                    {info.content}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {Array.isArray(sectionData?.faqs) && sectionData.faqs.length > 0 && (
                            <div
                                className="rounded-2xl p-5 sm:p-6 border backdrop-blur-xl shadow-xs"
                                style={{
                                    borderColor: hexToRgba(primaryColor, 0.22),
                                    backgroundColor: isDark ? 'rgba(24, 24, 27, 0.75)' : 'rgba(255, 255, 255, 0.9)',
                                }}
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <HelpCircle className="w-5 h-5" style={{ color: primaryColor }} />
                                    <h4 className="text-base font-bold text-gray-900 dark:text-gray-100">
                                        {t('Quick Answers')}
                                    </h4>
                                </div>
                                <div className="space-y-3">
                                    {sectionData.faqs.map((faq: any, index: number) => (
                                        <div
                                            key={index}
                                            className="pt-3 first:pt-0 border-t first:border-t-0 border-gray-100 dark:border-zinc-800"
                                        >
                                            <h5 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-1">
                                                {faq.question}
                                            </h5>
                                            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
