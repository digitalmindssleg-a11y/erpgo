import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import MediaPicker from '@/components/MediaPicker';
import { BarChart3, Image, Layout, Plus, Trash2, Type, Users } from 'lucide-react';

interface AboutProps {
    data: any;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (sectionKey: string, visible: boolean) => void;
}

export default function About({ data, getSectionData, updateSectionData, updateSectionVisibility }: AboutProps) {
    const { t } = useTranslation();
    const about = getSectionData('about');

    const normalizeColor = (val?: string, fallback = '#10b77f'): string => {
        if (!val) return fallback;
        const colorMap: Record<string, string> = {
            blue: '#3b82f6',
            green: '#10b981',
            purple: '#8b5cf6',
            orange: '#f59e0b',
            red: '#ef4444',
            yellow: '#eab308',
            cyan: '#06b6d4',
            indigo: '#6366f1',
            pink: '#ec4899',
            emerald: '#10b77f',
        };
        const key = val.trim().toLowerCase();
        return colorMap[key] || val;
    };

    return (
        <div className="space-y-6">
            {/* About Layout Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg shrink-0">
                                <Layout className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <CardTitle>{t('About Layout')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {t('Configure about section layout and positioning')}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="about_section_toggle" className="text-sm cursor-pointer">{t('Enable Section')}</Label>
                            <Switch
                                id="about_section_toggle"
                                checked={data.config_sections?.section_visibility?.about !== false}
                                onCheckedChange={(checked) => updateSectionVisibility('about', checked)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className={`grid grid-cols-1 ${about.layout === 'centered' ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-4`}>
                        <div className="space-y-2">
                            <Label htmlFor="about_layout">{t('Layout Style')}</Label>
                            <Select
                                value={about.layout || 'image-right'}
                                onValueChange={(val) => updateSectionData('about', { layout: val })}
                            >
                                <SelectTrigger id="about_layout" className="w-full">
                                    <SelectValue placeholder={t('Select layout')} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="image-right">{t('Content Left, Image Right')}</SelectItem>
                                    <SelectItem value="image-left">{t('Image Left, Content Right')}</SelectItem>
                                    <SelectItem value="editorial">{t('Editorial Story & Stats Row')}</SelectItem>
                                    <SelectItem value="centered">{t('Centered Content')}</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {about.layout === 'centered' && (
                            <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <Label htmlFor="about_is_background" className="cursor-pointer font-medium">
                                        {t('Is Background')}
                                    </Label>
                                    <Switch
                                        id="about_is_background"
                                        checked={Boolean(about.is_background === true || about.image_position === 'background')}
                                        onCheckedChange={(checked) =>
                                            updateSectionData('about', {
                                                is_background: checked,
                                                image_position: checked ? 'background' : 'default',
                                            })
                                        }
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {t('Display image as full background cover for centered content')}
                                </p>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="about_badge_text">{t('Badge / Pill Text')}</Label>
                            <Input
                                id="about_badge_text"
                                value={about.badge_text || ''}
                                onChange={(e) => updateSectionData('about', { badge_text: e.target.value })}
                                placeholder={t('About Us')}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* About Content Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg shrink-0">
                            <Type className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                            <CardTitle>{t('About Content')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {t('About section title, description and story')}
                            </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="about_title">{t('About Title')}</Label>
                        <Input
                            id="about_title"
                            value={about.title || ''}
                            onChange={(e) => updateSectionData('about', { title: e.target.value })}
                            placeholder={t('About ERPGo SaaS')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="about_description">{t('About Description')}</Label>
                        <Textarea
                            id="about_description"
                            value={about.description || ''}
                            onChange={(e) => updateSectionData('about', { description: e.target.value })}
                            placeholder={t('Tell visitors about your company')}
                            rows={3}
                            className="resize-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="about_story_title">{t('Story Title')}</Label>
                        <Input
                            id="about_story_title"
                            value={about.story_title || ''}
                            onChange={(e) => updateSectionData('about', { story_title: e.target.value })}
                            placeholder={t('Empowering Modern Enterprises')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="about_story_highlight">{t('Story Highlight / Tagline')}</Label>
                        <Input
                            id="about_story_highlight"
                            value={about.story_highlight || ''}
                            onChange={(e) => updateSectionData('about', { story_highlight: e.target.value })}
                            placeholder={t('One connected cloud ERP built for speed and clarity.')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="about_story_content">{t('Story Content')}</Label>
                        <Textarea
                            id="about_story_content"
                            value={about.story_content || ''}
                            onChange={(e) => updateSectionData('about', { story_content: e.target.value })}
                            placeholder={t('Founded to unify finance, HR, CRM, projects, and POS...')}
                            rows={4}
                            className="resize-none"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* About Image & Style Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg shrink-0">
                            <Image className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                            <CardTitle>{t('About Image & Style')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('Images, colors and visual effects')}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                            <Label>{t('About Image')}</Label>
                            <MediaPicker
                                value={about.image || ''}
                                onChange={(value) => updateSectionData('about', { image: value })}
                                placeholder={t('Select about section image...')}
                            />
                        </div>

                        {Boolean(about.image) && (
                            <div className="space-y-2 sm:col-span-2 md:col-span-1">
                                <div className="flex items-center justify-between gap-2">
                                    <Label htmlFor="about_parallax" className="cursor-pointer">{t('Parallax Effect')}</Label>
                                    <Switch
                                        id="about_parallax"
                                        checked={about.parallax || false}
                                        onCheckedChange={(checked) => updateSectionData('about', { parallax: checked })}
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">{t('Enable parallax scrolling effect')}</p>
                            </div>
                        )}
                    </div>

                    {!(about.layout === 'centered' && (about.is_background === true || about.image_position === 'background')) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-border/60">
                            <div className="space-y-2">
                                <Label htmlFor="about_image_title">{t('Image Title')}</Label>
                                <Input
                                    id="about_image_title"
                                    value={about.image_title || ''}
                                    onChange={(e) => updateSectionData('about', { image_title: e.target.value })}
                                    placeholder={t('Built for Modern Enterprises')}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="about_image_subtitle">{t('Image Subtitle')}</Label>
                                <Input
                                    id="about_image_subtitle"
                                    value={about.image_subtitle || ''}
                                    onChange={(e) => updateSectionData('about', { image_subtitle: e.target.value })}
                                    placeholder={t('Unified automation for teams of all sizes.')}
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2 md:col-span-1">
                                <Label htmlFor="about_image_icon">{t('Image Icon')}</Label>
                                <Select
                                    value={about.image_icon || 'sparkles'}
                                    onValueChange={(val) => updateSectionData('about', { image_icon: val })}
                                >
                                    <SelectTrigger id="about_image_icon" className="w-full">
                                        <SelectValue placeholder={t('Select icon')} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="target">{t('Target')}</SelectItem>
                                        <SelectItem value="heart">{t('Heart')}</SelectItem>
                                        <SelectItem value="award">{t('Award')}</SelectItem>
                                        <SelectItem value="lightbulb">{t('Lightbulb')}</SelectItem>
                                        <SelectItem value="star">{t('Star')}</SelectItem>
                                        <SelectItem value="shield">{t('Shield')}</SelectItem>
                                        <SelectItem value="users">{t('Users')}</SelectItem>
                                        <SelectItem value="zap">{t('Zap')}</SelectItem>
                                        <SelectItem value="sparkles">{t('Sparkles')}</SelectItem>
                                        <SelectItem value="trending-up">{t('Trending Up')}</SelectItem>
                                        <SelectItem value="globe">{t('Globe')}</SelectItem>
                                        <SelectItem value="briefcase">{t('Briefcase')}</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* About Statistics Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg shrink-0">
                            <BarChart3 className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div>
                            <CardTitle>{t('About Statistics')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('Key metrics and achievements')}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {(about.stats || []).map((stat: any, index: number) => {
                        const activeStatColor = normalizeColor(stat.color, '#3b82f6');
                        return (
                            <div key={index} className="bg-muted/30 border border-border rounded-xl p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                                        <span
                                            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-xs"
                                            style={{ backgroundColor: activeStatColor }}
                                        >
                                            {index + 1}
                                        </span>
                                        {t('Statistic')} {index + 1}
                                    </h4>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="text-muted-foreground shrink-0"
                                        onClick={() => {
                                            const newStats = (about.stats || []).filter((_: any, i: number) => i !== index);
                                            updateSectionData('about', { stats: newStats });
                                        }}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor={`about_stat_${index}_value`}>{t('Value')}</Label>
                                        <Input
                                            id={`about_stat_${index}_value`}
                                            value={stat.value || ''}
                                            onChange={(e) => {
                                                const newStats = [...(about.stats || [])];
                                                newStats[index] = { ...newStats[index], value: e.target.value };
                                                updateSectionData('about', { stats: newStats });
                                            }}
                                            placeholder="5+ Years"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor={`about_stat_${index}_label`}>{t('Label')}</Label>
                                        <Input
                                            id={`about_stat_${index}_label`}
                                            value={stat.label || ''}
                                            onChange={(e) => {
                                                const newStats = [...(about.stats || [])];
                                                newStats[index] = { ...newStats[index], label: e.target.value };
                                                updateSectionData('about', { stats: newStats });
                                            }}
                                            placeholder={t('Platform Innovation')}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor={`about_stat_${index}_color`}>{t('Color')}</Label>
                                        <div className="flex gap-2">
                                            <Input
                                                id={`about_stat_${index}_color`}
                                                type="color"
                                                value={activeStatColor.startsWith('#') && activeStatColor.length === 7 ? activeStatColor : '#3b82f6'}
                                                onChange={(e) => {
                                                    const newStats = [...(about.stats || [])];
                                                    newStats[index] = { ...newStats[index], color: e.target.value };
                                                    updateSectionData('about', { stats: newStats });
                                                }}
                                                className="w-16 h-10 p-1 cursor-pointer shrink-0"
                                            />
                                            <Input
                                                value={stat.color || activeStatColor}
                                                onChange={(e) => {
                                                    const newStats = [...(about.stats || [])];
                                                    newStats[index] = { ...newStats[index], color: e.target.value };
                                                    updateSectionData('about', { stats: newStats });
                                                }}
                                                placeholder="#3b82f6"
                                                className="flex-1 min-w-0"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    <Button
                        type="button"
                        variant="outline"
                        className="w-full border-2 border-primary/40 text-primary hover:bg-primary/5"
                        onClick={() => {
                            const newStats = [...(about.stats || []), { value: '', label: '', color: '#10b77f' }];
                            updateSectionData('about', { stats: newStats });
                        }}
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        {t('Add Statistic')}
                    </Button>
                </CardContent>
            </Card>

            {/* About Values Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg shrink-0">
                            <Users className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div>
                            <CardTitle>{t('About Values')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {t('Company values and mission statements')}
                            </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-border/60">
                        <div className="space-y-2">
                            <Label htmlFor="about_values_title">{t('Values Header Title')}</Label>
                            <Input
                                id="about_values_title"
                                value={about.values_title || ''}
                                onChange={(e) => updateSectionData('about', { values_title: e.target.value })}
                                placeholder={t('Our Core Principles')}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="about_values_subtitle">{t('Values Header Subtitle')}</Label>
                            <Input
                                id="about_values_subtitle"
                                value={about.values_subtitle || ''}
                                onChange={(e) => updateSectionData('about', { values_subtitle: e.target.value })}
                                placeholder={t('The guiding foundations shaping everything we deliver.')}
                            />
                        </div>
                    </div>

                    {(about.values || []).map((value: any, index: number) => {
                        const colors = data?.config_sections?.colors || {};
                        const isSolid = String(colors.bg_type || 'gradient').toLowerCase() === 'solid';
                        const primary = colors.primary || '#10b77f';
                        const palette = [primary, colors.secondary || primary, colors.accent || primary];
                        const activeValueColor = isSolid ? primary : palette[index % palette.length];
                        return (
                            <div key={index} className="bg-muted/30 border border-border rounded-xl p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                                        <span
                                            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-xs"
                                            style={{ backgroundColor: activeValueColor }}
                                        >
                                            {index + 1}
                                        </span>
                                        {t('Value')} {index + 1}
                                    </h4>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="text-muted-foreground shrink-0"
                                        onClick={() => {
                                            const newValues = (about.values || []).filter((_: any, i: number) => i !== index);
                                            updateSectionData('about', { values: newValues });
                                        }}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor={`about_value_${index}_title`}>{t('Title')}</Label>
                                        <Input
                                            id={`about_value_${index}_title`}
                                            value={value.title || ''}
                                            onChange={(e) => {
                                                const newValues = [...(about.values || [])];
                                                newValues[index] = { ...newValues[index], title: e.target.value };
                                                updateSectionData('about', { values: newValues });
                                            }}
                                            placeholder={t('Our Mission')}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor={`about_value_${index}_icon`}>{t('Icon')}</Label>
                                        <Select
                                            value={value.icon || 'target'}
                                            onValueChange={(val) => {
                                                const newValues = [...(about.values || [])];
                                                newValues[index] = { ...newValues[index], icon: val };
                                                updateSectionData('about', { values: newValues });
                                            }}
                                        >
                                            <SelectTrigger id={`about_value_${index}_icon`} className="w-full">
                                                <SelectValue placeholder={t('Select icon')} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="target">{t('Target')}</SelectItem>
                                                <SelectItem value="heart">{t('Heart')}</SelectItem>
                                                <SelectItem value="award">{t('Award')}</SelectItem>
                                                <SelectItem value="lightbulb">{t('Lightbulb')}</SelectItem>
                                                <SelectItem value="star">{t('Star')}</SelectItem>
                                                <SelectItem value="shield">{t('Shield')}</SelectItem>
                                                <SelectItem value="users">{t('Users')}</SelectItem>
                                                <SelectItem value="zap">{t('Zap')}</SelectItem>
                                                <SelectItem value="sparkles">{t('Sparkles')}</SelectItem>
                                                <SelectItem value="trending-up">{t('Trending Up')}</SelectItem>
                                                <SelectItem value="globe">{t('Globe')}</SelectItem>
                                                <SelectItem value="briefcase">{t('Briefcase')}</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-4">

                                    <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                                        <Label htmlFor={`about_value_${index}_description`}>{t('Description')}</Label>
                                        <Textarea
                                            id={`about_value_${index}_description`}
                                            value={value.description || ''}
                                            onChange={(e) => {
                                                const newValues = [...(about.values || [])];
                                                newValues[index] = { ...newValues[index], description: e.target.value };
                                                updateSectionData('about', { values: newValues });
                                            }}
                                            placeholder={t('To empower businesses with unified cloud ERP...')}
                                            rows={2}
                                            className="resize-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    <Button
                        type="button"
                        variant="outline"
                        className="w-full border-2 border-primary/40 text-primary hover:bg-primary/5"
                        onClick={() => {
                            const newValues = [...(about.values || []), { title: '', description: '', icon: 'target' }];
                            updateSectionData('about', { values: newValues });
                        }}
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        {t('Add Value')}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
