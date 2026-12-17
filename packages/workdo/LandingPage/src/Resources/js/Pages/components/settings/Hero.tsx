import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Layout, Monitor, Plus, Trash2 } from 'lucide-react';
import MediaPicker from '@/components/MediaPicker';

interface HeroProps {
    data: any;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (sectionKey: string, visible: boolean) => void;
}

export default function Hero({ data, getSectionData, updateSectionData, updateSectionVisibility }: HeroProps) {
    const { t } = useTranslation();
    const hero = getSectionData('hero');
    const currentVariant = hero.variant || 'hero1';

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                                <Layout className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                            </div>
                            <div>
                                <CardTitle>{t('Hero Content')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{t('Main headline and supporting text')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label className="text-sm">{t('Enable Section')}</Label>
                            <Switch
                                checked={data.config_sections?.section_visibility?.hero !== false}
                                onCheckedChange={(checked) => updateSectionVisibility('hero', checked)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>{t('Hero Variant')}</Label>
                        <Select
                            value={currentVariant}
                            onValueChange={(value) => updateSectionData('hero', { variant: value })}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder={t('Select Hero Style')} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="hero1">{t('Image Left Split')}</SelectItem>
                                <SelectItem value="hero2">{t('Image Right Split')}</SelectItem>
                                <SelectItem value="hero3">{t('Background Image')}</SelectItem>
                                <SelectItem value="hero4">{t('Minimal')}</SelectItem>
                                <SelectItem value="hero5">{t('Centered Showcase (Mockup Below)')}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="hero_announcement_text">{t('Announcement Badge')}</Label>
                        <Input
                            id="hero_announcement_text"
                            value={hero.announcement_text || ''}
                            onChange={(e) => updateSectionData('hero', { announcement_text: e.target.value })}
                            placeholder={t('New: Advanced Analytics Dashboard')}
                        />
                        <p className="text-xs text-muted-foreground">{t('Small announcement text shown above the title')}</p>
                    </div>

                    <div className="space-y-2">
                        <Label>{t('Hero Title')}</Label>
                        <Input
                            value={hero.title || ''}
                            onChange={(e) => updateSectionData('hero', { title: e.target.value })}
                            placeholder={t('Your main headline')}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>{t('Hero Subtitle')}</Label>
                        <Textarea
                            value={hero.subtitle || ''}
                            onChange={(e) => updateSectionData('hero', { subtitle: e.target.value })}
                            placeholder={t('Supporting text for your headline')}
                            rows={3}
                        />
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label>{t('Primary Button Text')}</Label>
                                <Input
                                    value={hero.primary_button_text || ''}
                                    onChange={(e) => updateSectionData('hero', { primary_button_text: e.target.value })}
                                    placeholder={t('Start Free Trial')}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>{t('Primary Button Link')}</Label>
                                <Input
                                    value={hero.primary_button_link || ''}
                                    onChange={(e) => updateSectionData('hero', { primary_button_link: e.target.value })}
                                    placeholder={t('Enter button link URL')}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label>{t('Secondary Button Text')}</Label>
                                <Input
                                    value={hero.secondary_button_text || ''}
                                    onChange={(e) => updateSectionData('hero', { secondary_button_text: e.target.value })}
                                    placeholder={t('Login')}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>{t('Secondary Button Link')}</Label>
                                <Input
                                    value={hero.secondary_button_link || ''}
                                    onChange={(e) => updateSectionData('hero', { secondary_button_link: e.target.value })}
                                    placeholder={t('Enter button link URL')}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="hero_button_style">{t('CTA Button Style')}</Label>
                        <Select
                            value={hero.button_style || 'gradient'}
                            onValueChange={(value) => updateSectionData('hero', { button_style: value })}
                        >
                            <SelectTrigger id="hero_button_style" className="w-full">
                                <SelectValue placeholder={t('Select CTA button style')} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="gradient">{t('Modern Gradient')}</SelectItem>
                                <SelectItem value="solid">{t('Solid Color')}</SelectItem>
                                <SelectItem value="outline">{t('Outline')}</SelectItem>
                                <SelectItem value="glass">{t('Glassmorphism')}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {currentVariant !== 'hero4' && (
                        <div className="space-y-2">
                            <Label>{t('Hero Image')}</Label>
                            <MediaPicker
                                value={hero.image || ''}
                                onChange={(value) => updateSectionData('hero', { image: value })}
                                placeholder={t('Select hero image')}
                            />
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Preview Images Tabs */}
            {!['hero3', 'hero4'].includes(currentVariant) && (
                <Card>
                    <CardHeader>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                                    <Monitor className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                </div>
                                <div>
                                    <CardTitle>{t('Preview Images Tabs')}</CardTitle>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {t('Interactive tab bar above mockup to switch screenshots dynamically')}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Label htmlFor="hero_preview_tabs_toggle" className="text-sm cursor-pointer">{t('Enable Tabs')}</Label>
                                <Switch
                                    id="hero_preview_tabs_toggle"
                                    checked={hero.show_preview_tabs === true}
                                    onCheckedChange={(checked) => updateSectionData('hero', { show_preview_tabs: Boolean(checked) })}
                                />
                            </div>
                        </div>
                    </CardHeader>
                    {hero.show_preview_tabs === true && (
                        <CardContent className="space-y-4">
                            {(hero.preview_tabs || []).map((tab: any, index: number) => (
                                <div key={index} className="bg-muted/30 border border-border rounded-xl p-4 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                                            {t('Tab')} #{index + 1}
                                        </span>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => {
                                                const newTabs = (hero.preview_tabs || []).filter((_: any, i: number) => i !== index);
                                                updateSectionData('hero', { preview_tabs: newTabs });
                                            }}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>{t('Tab Title')}</Label>
                                            <Input
                                                value={tab.title || ''}
                                                onChange={(e) => {
                                                    const newTabs = [...(hero.preview_tabs || [])];
                                                    newTabs[index] = { ...newTabs[index], title: e.target.value };
                                                    updateSectionData('hero', { preview_tabs: newTabs });
                                                }}
                                                placeholder={t('e.g. Dashboard')}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>{t('Tab Image')}</Label>
                                            <MediaPicker
                                                value={tab.image || ''}
                                                onChange={(value) => {
                                                    const newTabs = [...(hero.preview_tabs || [])];
                                                    newTabs[index] = { ...newTabs[index], image: value };
                                                    updateSectionData('hero', { preview_tabs: newTabs });
                                                }}
                                                placeholder={t('Select tab screenshot')}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    const newTabs = [...(hero.preview_tabs || []), { title: '', image: '' }];
                                    updateSectionData('hero', { preview_tabs: newTabs });
                                }}
                            >
                                <Plus className="h-4 w-4 mr-1.5" />
                                {t('Add Preview Tab')}
                            </Button>
                        </CardContent>
                    )}
                </Card>
            )}
        </div>
    );
}
