import { useState, useMemo } from 'react';
import { HelpCircle, Search, X, Plus, Minus, MessageCircle, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { hexToRgba, useIsDark, useScrollAnimation } from './utils';

interface FaqItem {
    id: number;
    question: string;
    answer: string;
}

interface FaqProps {
    settings?: any;
}

export default function Faq({ settings }: FaqProps) {
    const { t } = useTranslation();
    const { ref, isVisible } = useScrollAnimation(0.08);
    const sectionData = settings?.config_sections?.sections?.faq || {};

    const colors = settings?.config_sections?.colors || {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#065f46',
    };
    const primaryColor = colors.primary || '#10b77f';
    const secondaryColor = colors.secondary || primaryColor;
    const bgType = String(colors.bg_type || 'gradient').toLowerCase() === 'solid' ? 'solid' : 'gradient';

    const isDark = useIsDark(ref);

    const isContactEnabled = settings?.config_sections?.section_visibility?.contact !== false;

    const defaultFaqs: FaqItem[] = [
        {
            id: 1,
            question: t('What modules are included in ERPGo SaaS?'),
            answer: t(
                'ERPGo SaaS brings together Accounting, HRM, CRM, Project Management, and POS into a single unified cloud platform so your teams share real-time data without switching tools.'
            ),
        },
        {
            id: 2,
            question: t('Can I manage multiple companies or branches from one account?'),
            answer: t(
                'Yes! ERPGo SaaS supports multi-workspace and multi-branch management with isolated data, custom roles, and consolidated reporting across your entire organization.'
            ),
        },
        {
            id: 3,
            question: t('How secure is our financial and employee data?'),
            answer: t(
                'We use encrypted connections, granular role-based permissions, audit trails, and automated backups to keep your accounting, payroll, and client records protected.'
            ),
        },
        {
            id: 4,
            question: t('Can we upgrade, downgrade, or switch subscription plans anytime?'),
            answer: t(
                'Yes, you can upgrade or change your subscription plan at any time as your business grows, with instant access to additional users, storage, and add-on modules.'
            ),
        },
        {
            id: 5,
            question: t('Does ERPGo SaaS support automated invoicing and bank reconciliation?'),
            answer: t(
                'Yes, our Accounting module automates recurring invoices, tax calculations, expense tracking, and bank reconciliation with real-time financial statements.'
            ),
        },
        {
            id: 6,
            question: t('Can teams collaborate on tasks with Kanban boards and Gantt charts?'),
            answer: t(
                'Absolutely. Our Project Management module includes Kanban boards, Gantt timelines, milestone tracking, timesheets, and client portals for seamless delivery.'
            ),
        },
        {
            id: 7,
            question: t('Is payroll and attendance tracking automated in HRM?'),
            answer: t(
                'Yes, the HRM module handles employee onboarding, attendance, leave approvals, payslip generation, and performance reviews in one streamlined workflow.'
            ),
        },
        {
            id: 8,
            question: t('Do you offer customer support and onboarding assistance?'),
            answer: t(
                'Yes, our support team is available to help you configure modules, import existing data, and train your team so you can launch quickly with confidence.'
            ),
        },
    ];

    const displayFaqs: FaqItem[] =
        Array.isArray(sectionData?.faqs) && sectionData.faqs.length > 0
            ? sectionData.faqs.map((faq: any, index: number) => ({
                id: index + 1,
                question: faq.question || '',
                answer: faq.answer || '',
            }))
            : defaultFaqs;

    const [openFaq, setOpenFaq] = useState<number | null>(1);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredFaqs = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return displayFaqs;
        return displayFaqs.filter((faq) => {
            const q = (faq.question || '').toLowerCase();
            const a = (faq.answer || '').toLowerCase();
            return q.includes(query) || a.includes(query);
        });
    }, [displayFaqs, searchQuery]);

    const column1 = useMemo(() => filteredFaqs.filter((_, idx) => idx % 2 === 0), [filteredFaqs]);
    const column2 = useMemo(() => filteredFaqs.filter((_, idx) => idx % 2 === 1), [filteredFaqs]);

    const toggleFaq = (id: number) => {
        setOpenFaq((prev) => (prev === id ? null : id));
    };

    const renderFormattedTitle = (rawTitle?: string) => {
        const defaultText = t('Frequently Asked Questions');
        const titleText = rawTitle || defaultText;
        const words = titleText.trim().split(' ');
        if (words.length <= 2) {
            if (bgType === 'solid') {
                return (
                    <span style={{ color: primaryColor }} className="inline-block">
                        {titleText}
                    </span>
                );
            }
            return (
                <span
                    className="bg-clip-text text-transparent inline-block"
                    style={{
                        backgroundImage: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                    }}
                >
                    {titleText}
                </span>
            );
        }

        const highlightWords = words.slice(0, 2).join(' ');
        const remainingWords = words.slice(2).join(' ');

        return (
            <>
                {bgType === 'solid' ? (
                    <span style={{ color: primaryColor }} className="inline-block">
                        {highlightWords}
                    </span>
                ) : (
                    <span
                        className="bg-clip-text text-transparent inline-block"
                        style={{
                            backgroundImage: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                        }}
                    >
                        {highlightWords}
                    </span>
                )}{' '}
                <span className="text-gray-900 dark:text-gray-100">{remainingWords}</span>
            </>
        );
    };

    const renderFaqCard = (faq: FaqItem, absoluteIndex: number) => {
        const isOpen = openFaq === faq.id;
        const itemIndex = String(absoluteIndex + 1).padStart(2, '0');

        return (
            <div
                key={faq.id}
                className={`group rounded-2xl sm:rounded-3xl border transition-all duration-300 backdrop-blur-xl overflow-hidden hover:-translate-y-0.5 ${isOpen
                        ? isDark
                            ? 'bg-zinc-900/95 shadow-lg'
                            : 'bg-white shadow-md'
                        : isDark
                            ? 'bg-zinc-900/60 border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-900/85'
                            : 'bg-white/85 border-gray-200/80 hover:border-gray-300 hover:bg-white shadow-2xs'
                    }`}
                style={{
                    borderColor: isOpen ? hexToRgba(primaryColor, 0.45) : undefined,
                    boxShadow: isOpen ? `0 12px 28px -14px ${hexToRgba(primaryColor, 0.28)}` : undefined,
                }}
            >
                <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 sm:p-6 text-start flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    id={`faq-question-${faq.id}`}
                >
                    <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
                        <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs transition-all duration-300 ${isOpen
                                    ? 'text-white shadow-2xs scale-105'
                                    : isDark
                                        ? 'bg-zinc-800 text-gray-400 group-hover:text-gray-200'
                                        : 'bg-gray-100 text-gray-500 group-hover:text-gray-700'
                                }`}
                            style={
                                isOpen
                                    ? {
                                        background:
                                            bgType === 'solid'
                                                ? primaryColor
                                                : `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                                        color: '#ffffff',
                                    }
                                    : undefined
                            }
                        >
                            {itemIndex}
                        </div>

                        <h3
                            className={`text-sm sm:text-base font-bold transition-colors duration-200 text-start ${isOpen
                                    ? 'text-gray-900 dark:text-gray-100'
                                    : 'text-gray-800 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white'
                                }`}
                        >
                            {faq.question}
                        </h3>
                    </div>

                    <div
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen
                                ? 'rotate-180 shadow-2xs'
                                : isDark
                                    ? 'border-zinc-800 bg-zinc-950/70 text-gray-400 group-hover:text-white'
                                    : 'border-gray-200 bg-gray-50 text-gray-500 group-hover:text-gray-900'
                            }`}
                        style={
                            isOpen
                                ? {
                                    backgroundColor: hexToRgba(primaryColor, 0.12),
                                    borderColor: hexToRgba(primaryColor, 0.4),
                                    color: primaryColor,
                                }
                                : undefined
                        }
                    >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                </button>

                <div
                    id={`faq-answer-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${faq.id}`}
                    className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                >
                    <div className="overflow-hidden">
                        <div className="pt-0 pb-5 sm:pb-6 px-5 sm:px-6 pl-14 sm:pl-16 rtl:pl-5 rtl:pr-14 sm:rtl:pr-16 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-normal text-start border-t border-dashed border-gray-100 dark:border-zinc-800/80 mt-1">
                            <p className="pt-3">{faq.answer}</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section
            ref={ref}
            id="faq"
            className="py-16 sm:py-20 lg:py-24 bg-transparent relative select-none overflow-hidden transition-colors duration-300"
        >
            <style>{`
                .faq-cta-btn,
                .faq-cta-btn:hover,
                .faq-cta-btn:focus,
                .faq-cta-btn:active,
                .faq-cta-btn:visited {
                    color: #ffffff !important;
                }
                .faq-cta-btn:hover {
                    filter: brightness(0.92);
                }
                .faq-search-input,
                .faq-search-input:focus,
                .faq-search-input:active,
                .faq-search-input:hover {
                    background-color: transparent !important;
                    background: transparent !important;
                    border: none !important;
                    box-shadow: none !important;
                    outline: none !important;
                }
            `}</style>

            {bgType === 'gradient' && (
                <div
                    className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] sm:w-[1000px] h-[350px] sm:h-[450px] rounded-full pointer-events-none blur-3xl opacity-15 dark:opacity-10 -z-10"
                    style={{
                        background: `radial-gradient(circle at 50% 50%, ${hexToRgba(primaryColor, 0.4)} 0%, transparent 70%)`,
                    }}
                />
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div
                    className={`text-center max-w-3xl mx-auto mb-10 sm:mb-14 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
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
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>{sectionData?.badge_text || t('FAQ & Knowledge Base')}</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4 leading-[1.15]">
                        {renderFormattedTitle(sectionData?.title)}
                    </h2>

                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-normal mb-8 max-w-2xl mx-auto">
                        {sectionData?.subtitle ||
                            t("Everything you need to know about our all-in-one ERP platform. Can't find the answer you're looking for? Reach out anytime.")}
                    </p>

                    <div className="max-w-md mx-auto mb-6">
                        <div
                            className={`relative flex items-center px-3.5 py-2.5 rounded-2xl border transition-all duration-300 shadow-2xs ${isDark
                                    ? 'bg-zinc-900/80 border-zinc-800 focus-within:border-zinc-700'
                                    : 'bg-white border-gray-200/90 focus-within:border-gray-300'
                                }`}
                            style={{
                                boxShadow: searchQuery ? `0 0 0 1px ${hexToRgba(primaryColor, 0.3)}` : undefined,
                            }}
                        >
                            <Search className="w-4 h-4 text-gray-400 shrink-0 mr-2.5 rtl:mr-0 rtl:ml-2.5 pointer-events-none" />
                            <Input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('Search questions or keywords...')}
                                className="faq-search-input w-full py-1 bg-transparent! dark:bg-transparent! text-xs sm:text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 border-0 shadow-none focus-visible:ring-0 focus-visible:border-transparent focus:outline-hidden h-auto rounded-none px-0 font-medium"
                                style={{ backgroundColor: 'transparent' }}
                                aria-label={t('Search FAQs')}
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
                                    aria-label={t('Clear search')}
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>

                        {searchQuery && (
                            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mt-2 px-1">
                                <span>
                                    {t('Showing {{count}} of {{total}} questions', {
                                        count: filteredFaqs.length,
                                        total: displayFaqs.length,
                                    })}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="font-semibold cursor-pointer hover:underline"
                                    style={{ color: primaryColor }}
                                >
                                    {t('Reset filter')}
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {filteredFaqs.length > 0 ? (
                    <div
                        className={`grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start transition-all duration-700 delay-100 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <div className="space-y-4">
                            {column1.map((faq, colIndex) => renderFaqCard(faq, colIndex * 2))}
                        </div>
                        <div className="space-y-4">
                            {column2.map((faq, colIndex) => renderFaqCard(faq, colIndex * 2 + 1))}
                        </div>
                    </div>
                ) : (
                    <div
                        className={`text-center py-12 px-6 rounded-3xl border max-w-xl mx-auto ${isDark ? 'bg-zinc-900/40 border-zinc-800' : 'bg-gray-50/80 border-gray-200'
                            }`}
                    >
                        <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-2xs"
                            style={{
                                backgroundColor: hexToRgba(primaryColor, 0.12),
                                color: primaryColor,
                            }}
                        >
                            <Search className="w-6 h-6" />
                        </div>
                        <h4 className="text-base font-bold text-gray-900 dark:text-gray-100 mb-1">
                            {t('No matching questions found')}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4 max-w-sm mx-auto">
                            {t("We couldn't find any questions matching \"{{query}}\". Try a different keyword.", {
                                query: searchQuery,
                            })}
                        </p>
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer border shadow-2xs transition-all hover:scale-105"
                            style={{
                                backgroundColor: hexToRgba(primaryColor, isDark ? 0.2 : 0.1),
                                borderColor: hexToRgba(primaryColor, 0.3),
                                color: primaryColor,
                            }}
                        >
                            <X className="w-3.5 h-3.5" />
                            <span>{t('Clear search & show all')}</span>
                        </button>
                    </div>
                )}

                {isContactEnabled && (
                    <div
                        className={`mt-12 sm:mt-16 transition-all duration-700 delay-200 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <div
                            className={`rounded-3xl p-6 sm:p-8 border backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto ${isDark
                                    ? 'bg-zinc-900/70 border-zinc-800/90 shadow-lg'
                                    : 'bg-white/95 border-gray-200/90 shadow-sm'
                                }`}
                        >
                            <div className="flex items-center gap-4 text-center sm:text-start">
                                <div
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs"
                                    style={{
                                        backgroundColor: hexToRgba(primaryColor, isDark ? 0.2 : 0.1),
                                        color: primaryColor,
                                    }}
                                >
                                    <MessageCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100">
                                        {sectionData?.cta_text || t('Still have questions?')}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-normal mt-0.5">
                                        {t("Can't find the answer you're looking for? Our friendly team is here to help.")}
                                    </p>
                                </div>
                            </div>

                            <a
                                href="#contact"
                                className="faq-cta-btn group inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-xs sm:text-sm text-white shadow-xs hover:shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0 !text-white hover:!text-white"
                                style={{
                                    background:
                                        bgType === 'solid'
                                            ? primaryColor
                                            : `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                                    backgroundColor: primaryColor,
                                    color: '#ffffff',
                                }}
                            >
                                <span>{sectionData?.button_text || t('Contact Support')}</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" />
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
