import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { HelpCircle, Plus, Trash2 } from 'lucide-react';

interface FaqProps {
    data: any;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (sectionKey: string, visible: boolean) => void;
}

export default function Faq({ data, getSectionData, updateSectionData, updateSectionVisibility }: FaqProps) {
    const { t } = useTranslation();
    const faqSection = getSectionData('faq');

    return (
        <div className="space-y-6">
            {/* FAQ Section Content Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-sky-100 dark:bg-sky-900/30 rounded-lg shrink-0">
                                <HelpCircle className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                            </div>
                            <div>
                                <CardTitle>{t('FAQ Section Content')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{t('Section title, subtitle and CTA')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="faq_section_toggle" className="text-sm cursor-pointer">{t('Enable Section')}</Label>
                            <Switch
                                id="faq_section_toggle"
                                checked={data?.config_sections?.section_visibility?.faq !== false}
                                onCheckedChange={(checked) => updateSectionVisibility('faq', checked)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="faq_badge_text">{t('Badge / Pill Text')}</Label>
                        <Input
                            id="faq_badge_text"
                            value={faqSection.badge_text || ''}
                            onChange={(e) => updateSectionData('faq', { badge_text: e.target.value })}
                            placeholder={t('FAQ & Knowledge Base')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="faq_title">{t('Section Title')}</Label>
                        <Input
                            id="faq_title"
                            value={faqSection.title || ''}
                            onChange={(e) => updateSectionData('faq', { title: e.target.value })}
                            placeholder={t('Frequently Asked Questions')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="faq_subtitle">{t('Section Subtitle')}</Label>
                        <Textarea
                            id="faq_subtitle"
                            value={faqSection.subtitle || ''}
                            onChange={(e) => updateSectionData('faq', { subtitle: e.target.value })}
                            placeholder={t("Got questions? We've got answers...")}
                            rows={3}
                            className="resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="faq_cta_text">{t('CTA Text')}</Label>
                            <Input
                                id="faq_cta_text"
                                value={faqSection.cta_text || ''}
                                onChange={(e) => updateSectionData('faq', { cta_text: e.target.value })}
                                placeholder={t('Still have questions?')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="faq_button_text">{t('Button Text')}</Label>
                            <Input
                                id="faq_button_text"
                                value={faqSection.button_text || ''}
                                onChange={(e) => updateSectionData('faq', { button_text: e.target.value })}
                                placeholder={t('Contact Support')}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* FAQs List Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 dark:bg-slate-900/30 rounded-lg shrink-0">
                            <HelpCircle className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                        </div>
                        <div>
                            <CardTitle>{t('FAQs')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('Frequently asked questions and answers')}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {(faqSection.faqs || []).map((faq: any, index: number) => (
                        <div key={index} className="bg-muted/30 border border-border rounded-xl p-5">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="font-semibold text-foreground flex items-center gap-2">
                                    <span className="w-6 h-6 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                                        {index + 1}
                                    </span>
                                    {t('FAQ')} {index + 1}
                                </h4>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="text-muted-foreground shrink-0"
                                    onClick={() => {
                                        const newFaqs = (faqSection.faqs || []).filter((_: any, i: number) => i !== index);
                                        updateSectionData('faq', { faqs: newFaqs });
                                    }}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor={`faq_${index}_question`}>{t('Question')}</Label>
                                    <Input
                                        id={`faq_${index}_question`}
                                        value={faq.question || ''}
                                        onChange={(e) => {
                                            const newFaqs = [...(faqSection.faqs || [])];
                                            newFaqs[index] = { ...newFaqs[index], question: e.target.value };
                                            updateSectionData('faq', { faqs: newFaqs });
                                        }}
                                        placeholder={t('What modules are included in ERPGo SaaS?')}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`faq_${index}_answer`}>{t('Answer')}</Label>
                                    <Textarea
                                        id={`faq_${index}_answer`}
                                        value={faq.answer || ''}
                                        onChange={(e) => {
                                            const newFaqs = [...(faqSection.faqs || [])];
                                            newFaqs[index] = { ...newFaqs[index], answer: e.target.value };
                                            updateSectionData('faq', { faqs: newFaqs });
                                        }}
                                        placeholder={t('ERPGo SaaS brings together Accounting, HRM, CRM...')}
                                        rows={3}
                                        className="resize-none"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}

                    <Button
                        type="button"
                        variant="outline"
                        className="w-full border-2 border-primary/40 text-primary hover:bg-primary/5"
                        onClick={() => {
                            const newFaqs = [...(faqSection.faqs || []), { question: '', answer: '' }];
                            updateSectionData('faq', { faqs: newFaqs });
                        }}
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        {t('Add FAQ')}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
