import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Phone, Plus, Trash2, Type } from 'lucide-react';

interface ContactProps {
    data: any;
    setData: (field: string, value: any) => void;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (sectionKey: string, visible: boolean) => void;
}

export default function Contact({
    data,
    setData,
    getSectionData,
    updateSectionData,
    updateSectionVisibility,
}: ContactProps) {
    const { t } = useTranslation();
    const contact = getSectionData('contact');

    return (
        <div className="space-y-6">
            {/* Contact Section Content Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg shrink-0">
                                <Type className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                            </div>
                            <div>
                                <CardTitle>{t('Contact Section Content')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {t('Contact section titles and descriptions')}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="contact_section_toggle" className="text-sm cursor-pointer">
                                {t('Enable Section')}
                            </Label>
                            <Switch
                                id="contact_section_toggle"
                                checked={data?.config_sections?.section_visibility?.contact !== false}
                                onCheckedChange={(checked) => updateSectionVisibility('contact', checked)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="contact_badge_text">{t('Badge / Pill Text')}</Label>
                        <Input
                            id="contact_badge_text"
                            value={contact.badge_text || ''}
                            onChange={(e) => updateSectionData('contact', { badge_text: e.target.value })}
                            placeholder={t('Contact Us')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="contact_title">{t('Section Title')}</Label>
                        <Input
                            id="contact_title"
                            value={contact.title || ''}
                            onChange={(e) => updateSectionData('contact', { title: e.target.value })}
                            placeholder={t('Get in Touch')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="contact_subtitle">{t('Section Subtitle')}</Label>
                        <Textarea
                            id="contact_subtitle"
                            value={contact.subtitle || ''}
                            onChange={(e) => updateSectionData('contact', { subtitle: e.target.value })}
                            placeholder={t('Have questions about ERPGo SaaS?...')}
                            rows={3}
                            className="resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="contact_form_title">{t('Form Title')}</Label>
                            <Input
                                id="contact_form_title"
                                value={contact.form_title || ''}
                                onChange={(e) => updateSectionData('contact', { form_title: e.target.value })}
                                placeholder={t('Send us a Message')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="contact_info_title">{t('Contact Info Title')}</Label>
                            <Input
                                id="contact_info_title"
                                value={contact.info_title || ''}
                                onChange={(e) => updateSectionData('contact', { info_title: e.target.value })}
                                placeholder={t('Contact Information')}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="contact_info_description">{t('Contact Info Description')}</Label>
                        <Textarea
                            id="contact_info_description"
                            value={contact.info_description || ''}
                            onChange={(e) => updateSectionData('contact', { info_description: e.target.value })}
                            placeholder={t("We're here to help and answer any question...")}
                            rows={3}
                            className="resize-none"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Contact Information Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg shrink-0">
                            <Phone className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                            <CardTitle>{t('Contact Information')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('Company contact details')}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="contact_email_sec">{t('Email Address')}</Label>
                            <Input
                                id="contact_email_sec"
                                value={data.contact_email || ''}
                                onChange={(e) => setData('contact_email', e.target.value)}
                                placeholder="support@erpgosaas.com"
                                type="email"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="contact_phone_sec">{t('Phone Number')}</Label>
                            <Input
                                id="contact_phone_sec"
                                value={data.contact_phone || ''}
                                onChange={(e) => setData('contact_phone', e.target.value)}
                                placeholder="+1 (555) 123-4567"
                            />
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="contact_address_sec">{t('Address')}</Label>
                            <Textarea
                                id="contact_address_sec"
                                value={data.contact_address || ''}
                                onChange={(e) => setData('contact_address', e.target.value)}
                                placeholder="123 Business Ave, City, State 12345"
                                rows={2}
                                className="resize-none"
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Contact FAQs Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg shrink-0">
                            <FileText className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                            <CardTitle>{t('Contact FAQs')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {t('Contact-related frequently asked questions')}
                            </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {(contact.faqs || []).map((faq: any, index: number) => (
                        <div key={index} className="p-4 border border-border rounded-xl space-y-4 bg-muted/30">
                            <div className="flex items-center justify-between">
                                <h4 className="font-medium text-foreground flex items-center gap-2">
                                    <span className="w-6 h-6 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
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
                                        const newFaqs = (contact.faqs || []).filter((_: any, i: number) => i !== index);
                                        updateSectionData('contact', { faqs: newFaqs });
                                    }}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor={`contact_faq_${index}_question`}>{t('Question')}</Label>
                                    <Input
                                        id={`contact_faq_${index}_question`}
                                        value={faq.question || ''}
                                        onChange={(e) => {
                                            const newFaqs = [...(contact.faqs || [])];
                                            newFaqs[index] = { ...newFaqs[index], question: e.target.value };
                                            updateSectionData('contact', { faqs: newFaqs });
                                        }}
                                        placeholder={t('How quickly do you respond?')}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`contact_faq_${index}_answer`}>{t('Answer')}</Label>
                                    <Textarea
                                        id={`contact_faq_${index}_answer`}
                                        value={faq.answer || ''}
                                        onChange={(e) => {
                                            const newFaqs = [...(contact.faqs || [])];
                                            newFaqs[index] = { ...newFaqs[index], answer: e.target.value };
                                            updateSectionData('contact', { faqs: newFaqs });
                                        }}
                                        placeholder={t('We typically respond within 24 hours...')}
                                        rows={2}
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
                            const newFaqs = [...(contact.faqs || []), { question: '', answer: '' }];
                            updateSectionData('contact', { faqs: newFaqs });
                        }}
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        {t('Add Contact FAQ')}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
