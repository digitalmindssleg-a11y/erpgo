import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import MediaPicker from '@/components/MediaPicker';
import { MessageSquareQuote, Plus, Settings as SettingsIcon, Trash2, Type } from 'lucide-react';

interface TestimonialsProps {
    data: any;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (sectionKey: string, visible: boolean) => void;
}

export default function Testimonials({
    data,
    getSectionData,
    updateSectionData,
    updateSectionVisibility,
}: TestimonialsProps) {
    const { t } = useTranslation();
    const testimonials = getSectionData('testimonials');

    return (
        <div className="space-y-6">
            {/* Testimonials Content Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg shrink-0">
                                <Type className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <CardTitle>{t('Testimonials Content')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{t('Section title and description')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="testimonials_section_toggle" className="text-sm cursor-pointer">{t('Enable Section')}</Label>
                            <Switch
                                id="testimonials_section_toggle"
                                checked={data?.config_sections?.section_visibility?.testimonials !== false}
                                onCheckedChange={(checked) => updateSectionVisibility('testimonials', checked)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="testimonials_badge_text">{t('Badge / Pill Text')}</Label>
                        <Input
                            id="testimonials_badge_text"
                            value={testimonials.badge_text || ''}
                            onChange={(e) => updateSectionData('testimonials', { badge_text: e.target.value })}
                            placeholder={t('Testimonials')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="testimonials_title">{t('Section Title')}</Label>
                        <Input
                            id="testimonials_title"
                            value={testimonials.title || ''}
                            onChange={(e) => updateSectionData('testimonials', { title: e.target.value })}
                            placeholder={t('Why Businesses Trust Us? Hear It From Them!')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="testimonials_subtitle">{t('Section Subtitle')}</Label>
                        <Textarea
                            id="testimonials_subtitle"
                            value={testimonials.subtitle || ''}
                            onChange={(e) => updateSectionData('testimonials', { subtitle: e.target.value })}
                            placeholder={t("Don't just take our word for it...")}
                            rows={3}
                            className="resize-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="testimonials_layout">{t('Layout Variant')}</Label>
                        <Select
                            value={testimonials.layout || 'featured'}
                            onValueChange={(value) => updateSectionData('testimonials', { layout: value })}
                        >
                            <SelectTrigger id="testimonials_layout" className="w-full">
                                <SelectValue placeholder={t('Select layout variant')} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="featured">{t('Featured Split Slider (Rating & Carousel)')}</SelectItem>
                                <SelectItem value="grid">{t('Cards Grid')}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Trust Indicators Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg shrink-0">
                                <SettingsIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                            </div>
                            <div>
                                <CardTitle>{t('Trust Indicators')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{t('Statistics that build credibility')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="testimonials_trust_stats_toggle" className="text-sm cursor-pointer">{t('Enable Bottom Trust Bar')}</Label>
                            <Switch
                                id="testimonials_trust_stats_toggle"
                                checked={testimonials.show_trust_stats !== false}
                                onCheckedChange={(checked) => updateSectionData('testimonials', { show_trust_stats: Boolean(checked) })}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {(testimonials.layout || 'featured') !== 'grid' && (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="testimonials_rating_score">{t('Rating Score')}</Label>
                                    <Input
                                        id="testimonials_rating_score"
                                        value={testimonials.rating_score || ''}
                                        onChange={(e) => updateSectionData('testimonials', { rating_score: e.target.value })}
                                        placeholder="4.9/5"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="testimonials_reviews_count">{t('Reviews Count Badge')}</Label>
                                    <Input
                                        id="testimonials_reviews_count"
                                        value={testimonials.reviews_count || ''}
                                        onChange={(e) => updateSectionData('testimonials', { reviews_count: e.target.value })}
                                        placeholder={t('200+ Verified Reviews')}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="testimonials_trust_description">{t('Rating Tagline')}</Label>
                                <Input
                                    id="testimonials_trust_description"
                                    value={testimonials.trust_description || ''}
                                    onChange={(e) => updateSectionData('testimonials', { trust_description: e.target.value })}
                                    placeholder={t('Customer experiences that speak for themselves')}
                                />
                            </div>
                        </>
                    )}

                    {testimonials.show_trust_stats !== false && (
                        <>
                            <div className="space-y-2">
                                <Label htmlFor="testimonials_trust_title">{t('Trust Section Title')}</Label>
                                <Input
                                    id="testimonials_trust_title"
                                    value={testimonials.trust_title || ''}
                                    onChange={(e) => updateSectionData('testimonials', { trust_title: e.target.value })}
                                    placeholder={t('Trusted by Businesses Worldwide')}
                                />
                            </div>

                            {(testimonials.trust_stats || []).map((stat: any, index: number) => (
                                <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 border border-border rounded-xl bg-muted/30">
                                    <div className="space-y-2">
                                        <Label htmlFor={`trust_stat_${index}_value`}>{t('Value')}</Label>
                                        <Input
                                            id={`trust_stat_${index}_value`}
                                            value={stat.value || ''}
                                            onChange={(e) => {
                                                const newStats = [...(testimonials.trust_stats || [])];
                                                newStats[index] = { ...newStats[index], value: e.target.value };
                                                updateSectionData('testimonials', { trust_stats: newStats });
                                            }}
                                            placeholder="500+"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor={`trust_stat_${index}_label`}>{t('Label')}</Label>
                                        <div className="flex gap-2">
                                            <Input
                                                id={`trust_stat_${index}_label`}
                                                value={stat.label || ''}
                                                onChange={(e) => {
                                                    const newStats = [...(testimonials.trust_stats || [])];
                                                    newStats[index] = { ...newStats[index], label: e.target.value };
                                                    updateSectionData('testimonials', { trust_stats: newStats });
                                                }}
                                                placeholder={t('Companies Served')}
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="text-muted-foreground shrink-0"
                                                onClick={() => {
                                                    const newStats = (testimonials.trust_stats || []).filter((_: any, i: number) => i !== index);
                                                    updateSectionData('testimonials', { trust_stats: newStats });
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <Button
                                type="button"
                                variant="outline"
                                className="w-full border-2 border-primary/40 text-primary hover:bg-primary/5"
                                onClick={() => {
                                    const newStats = [...(testimonials.trust_stats || []), { value: '', label: '' }];
                                    updateSectionData('testimonials', { trust_stats: newStats });
                                }}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                {t('Add Trust Statistic')}
                            </Button>
                        </>
                    )}
                </CardContent>
            </Card>

            {/* Testimonials List Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-lime-100 dark:bg-lime-900/30 rounded-lg shrink-0">
                            <MessageSquareQuote className="h-5 w-5 text-lime-600 dark:text-lime-400" />
                        </div>
                        <div>
                            <CardTitle>{t('Customer Testimonials')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('Customer reviews and feedback')}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {(testimonials.testimonials || []).map((testimonial: any, index: number) => (
                        <div key={index} className="bg-muted/30 border border-border rounded-xl p-5">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="font-semibold text-foreground flex items-center gap-2">
                                    <span className="w-6 h-6 bg-lime-100 dark:bg-lime-900/40 text-lime-600 dark:text-lime-400 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                                        {index + 1}
                                    </span>
                                    {t('Testimonial')} {index + 1}
                                </h4>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="text-muted-foreground shrink-0"
                                    onClick={() => {
                                        const newTestimonials = (testimonials.testimonials || []).filter((_: any, i: number) => i !== index);
                                        updateSectionData('testimonials', { testimonials: newTestimonials });
                                    }}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor={`testimonial_${index}_name`}>{t('Name')}</Label>
                                    <Input
                                        id={`testimonial_${index}_name`}
                                        value={testimonial.name || ''}
                                        onChange={(e) => {
                                            const newTestimonials = [...(testimonials.testimonials || [])];
                                            newTestimonials[index] = { ...newTestimonials[index], name: e.target.value };
                                            updateSectionData('testimonials', { testimonials: newTestimonials });
                                        }}
                                        placeholder={t('John Doe')}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`testimonial_${index}_role`}>{t('Role')}</Label>
                                    <Input
                                        id={`testimonial_${index}_role`}
                                        value={testimonial.role || ''}
                                        onChange={(e) => {
                                            const newTestimonials = [...(testimonials.testimonials || [])];
                                            newTestimonials[index] = { ...newTestimonials[index], role: e.target.value };
                                            updateSectionData('testimonials', { testimonials: newTestimonials });
                                        }}
                                        placeholder={t('CEO')}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`testimonial_${index}_company`}>{t('Company')}</Label>
                                    <Input
                                        id={`testimonial_${index}_company`}
                                        value={testimonial.company || ''}
                                        onChange={(e) => {
                                            const newTestimonials = [...(testimonials.testimonials || [])];
                                            newTestimonials[index] = { ...newTestimonials[index], company: e.target.value };
                                            updateSectionData('testimonials', { testimonials: newTestimonials });
                                        }}
                                        placeholder={t('Company Name')}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`testimonial_${index}_rating`}>{t('Rating')}</Label>
                                    <Select
                                        value={String(testimonial.rating || 5)}
                                        onValueChange={(value) => {
                                            const newTestimonials = [...(testimonials.testimonials || [])];
                                            newTestimonials[index] = { ...newTestimonials[index], rating: parseInt(value) };
                                            updateSectionData('testimonials', { testimonials: newTestimonials });
                                        }}
                                    >
                                        <SelectTrigger id={`testimonial_${index}_rating`} className="w-full">
                                            <SelectValue placeholder={t('Select rating')} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">{t('1 Star')}</SelectItem>
                                            <SelectItem value="2">{t('2 Stars')}</SelectItem>
                                            <SelectItem value="3">{t('3 Stars')}</SelectItem>
                                            <SelectItem value="4">{t('4 Stars')}</SelectItem>
                                            <SelectItem value="5">{t('5 Stars')}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2 sm:col-span-2">
                                    <Label>{t('Avatar Image')}</Label>
                                    <MediaPicker
                                        value={testimonial.avatar || ''}
                                        onChange={(value) => {
                                            const newTestimonials = [...(testimonials.testimonials || [])];
                                            newTestimonials[index] = { ...newTestimonials[index], avatar: value };
                                            updateSectionData('testimonials', { testimonials: newTestimonials });
                                        }}
                                        placeholder={t('Select avatar image...')}
                                    />
                                </div>

                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor={`testimonial_${index}_content`}>{t('Content')}</Label>
                                    <Textarea
                                        id={`testimonial_${index}_content`}
                                        value={testimonial.content || ''}
                                        onChange={(e) => {
                                            const newTestimonials = [...(testimonials.testimonials || [])];
                                            newTestimonials[index] = { ...newTestimonials[index], content: e.target.value };
                                            updateSectionData('testimonials', { testimonials: newTestimonials });
                                        }}
                                        placeholder={t('Testimonial content...')}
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
                            const newTestimonials = [
                                ...(testimonials.testimonials || []),
                                { name: '', role: '', company: '', content: '', rating: 5, avatar: '' },
                            ];
                            updateSectionData('testimonials', { testimonials: newTestimonials });
                        }}
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        {t('Add Testimonial')}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
