import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Palette } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ColorsProps {
    data: any;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (key: string, visible: boolean) => void;
    setData: (key: string, value: any) => void;
}

export default function Colors({ data, setData }: ColorsProps) {
    const { t } = useTranslation();

    const colors = {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#065f46',
        bg_type: 'solid',
        bg_shape: 'none',
        gradient_direction: 'vertical',
        ...(data.config_sections?.colors || {}),
    };

    const updateColors = (colorKey: string, value: string) => {
        const updatedColors = { ...colors, [colorKey]: value };
        setData('config_sections', {
            ...data.config_sections,
            colors: updatedColors,
        });
    };

    const presetColors = [
        { name: 'Green', primary: '#10b77f', secondary: '#059669', accent: '#065f46' },
        { name: 'Blue', primary: '#3b82f6', secondary: '#1d4ed8', accent: '#1e3a8a' },
        { name: 'Purple', primary: '#8b5cf6', secondary: '#7c3aed', accent: '#581c87' },
        { name: 'Orange', primary: '#f97316', secondary: '#ea580c', accent: '#9a3412' },
        { name: 'Red', primary: '#ef4444', secondary: '#dc2626', accent: '#991b1b' },
    ];

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <CardTitle>{t('Color Settings')}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <Label htmlFor="primary-color">{t('Primary Color')}</Label>
                            <div className="flex gap-2 mt-1">
                                <Input
                                    id="primary-color"
                                    type="color"
                                    value={colors.primary}
                                    onChange={(e) => updateColors('primary', e.target.value)}
                                    className="w-16 h-10 p-1 border rounded cursor-pointer"
                                />
                                <Input
                                    type="text"
                                    value={colors.primary}
                                    onChange={(e) => updateColors('primary', e.target.value)}
                                    className="flex-1"
                                    placeholder="#3b82f6"
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="secondary-color">{t('Secondary Color')}</Label>
                            <div className="flex gap-2 mt-1">
                                <Input
                                    id="secondary-color"
                                    type="color"
                                    value={colors.secondary}
                                    onChange={(e) => updateColors('secondary', e.target.value)}
                                    className="w-16 h-10 p-1 border rounded cursor-pointer"
                                />
                                <Input
                                    type="text"
                                    value={colors.secondary}
                                    onChange={(e) => updateColors('secondary', e.target.value)}
                                    className="flex-1"
                                    placeholder="#8b5cf6"
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="accent-color">{t('Accent Color')}</Label>
                            <div className="flex gap-2 mt-1">
                                <Input
                                    id="accent-color"
                                    type="color"
                                    value={colors.accent}
                                    onChange={(e) => updateColors('accent', e.target.value)}
                                    className="w-16 h-10 p-1 border rounded cursor-pointer"
                                />
                                <Input
                                    type="text"
                                    value={colors.accent}
                                    onChange={(e) => updateColors('accent', e.target.value)}
                                    className="flex-1"
                                    placeholder="#10b77f"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <Label>{t('Color Presets')}</Label>
                        <div className="grid grid-cols-3 gap-3 mt-3 sm:grid-cols-5">
                            {presetColors.map((preset) => {
                                const isActive =
                                    colors.primary === preset.primary &&
                                    colors.secondary === preset.secondary &&
                                    colors.accent === preset.accent;
                                return (
                                    <button
                                        key={preset.name}
                                        type="button"
                                        onClick={() => {
                                            setData('config_sections', {
                                                ...data.config_sections,
                                                colors: {
                                                    ...colors,
                                                    primary: preset.primary,
                                                    secondary: preset.secondary,
                                                    accent: preset.accent,
                                                },
                                            });
                                        }}
                                        className={`p-3 border-2 rounded-xl hover:shadow-lg transition-all transform hover:scale-105 ${isActive
                                                ? 'border-blue-500 shadow-lg ring-2 ring-blue-200 dark:ring-blue-900'
                                                : 'border-gray-200 dark:border-zinc-700 hover:border-gray-300 dark:hover:border-zinc-600'
                                            }`}
                                        title={preset.name}
                                    >
                                        <div className="flex justify-center gap-1 mb-2">
                                            <div
                                                className="w-6 h-6 rounded-full shadow-sm"
                                                style={{ backgroundColor: preset.primary }}
                                            />
                                            <div
                                                className="w-6 h-6 rounded-full shadow-sm"
                                                style={{ backgroundColor: preset.secondary }}
                                            />
                                            <div
                                                className="w-6 h-6 rounded-full shadow-sm"
                                                style={{ backgroundColor: preset.accent }}
                                            />
                                        </div>
                                        <div
                                            className={`text-xs font-medium ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                                                }`}
                                        >
                                            {preset.name}
                                        </div>
                                        {isActive && (
                                            <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto mt-1" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Background Style & Variants */}
                    <div className="p-4 rounded-xl border border-gray-200 dark:border-zinc-700 bg-muted/20 dark:bg-zinc-900/50">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg shrink-0">
                                <Palette className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <div>
                                <h4 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                                    {t('Background Style & Variants')}
                                </h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {t('Global background style and shape animations across all landing page sections')}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                            <div className="space-y-2">
                                <Label htmlFor="global_bg_shape">{t('Background Shapes & Animations')}</Label>
                                <Select
                                    value={colors.bg_shape || 'none'}
                                    onValueChange={(value) => updateColors('bg_shape', value)}
                                >
                                    <SelectTrigger id="global_bg_shape" className="w-full">
                                        <SelectValue placeholder={t('Select background shape')} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">{t('None (Clean)')}</SelectItem>
                                        <SelectItem value="dots">{t('Dot Matrix (Animated)')}</SelectItem>
                                        <SelectItem value="square">{t('Squares / Grid Lines')}</SelectItem>
                                        <SelectItem value="circle">{t('Concentric Circles')}</SelectItem>
                                        <SelectItem value="pentagon">{t('Pentagons & Polygons')}</SelectItem>
                                        <SelectItem value="strips">{t('Diagonal Light Stripes')}</SelectItem>
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-muted-foreground">
                                    {t('Animated geometry powered by primary & accent colors')}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="global_bg_type">{t('Background Type')}</Label>
                                <Select
                                    value={colors.bg_type || 'solid'}
                                    onValueChange={(value) => updateColors('bg_type', value)}
                                >
                                    <SelectTrigger id="global_bg_type" className="w-full">
                                        <SelectValue placeholder={t('Select background type')} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="solid">{t('Solid Surface')}</SelectItem>
                                        <SelectItem value="gradient">{t('Modern Brand Gradient')}</SelectItem>
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-muted-foreground">
                                    {t('Dynamically derived from theme colors and appearance mode')}
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="global_gradient_direction">{t('Gradient Direction')}</Label>
                                <Select
                                    value={colors.gradient_direction || 'vertical'}
                                    onValueChange={(value) => updateColors('gradient_direction', value)}
                                    disabled={colors.bg_type !== 'gradient'}
                                >
                                    <SelectTrigger id="global_gradient_direction" className="w-full">
                                        <SelectValue placeholder={t('Select gradient direction')} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="vertical">{t('Vertical (Top to Bottom)')}</SelectItem>
                                        <SelectItem value="horizontal">{t('Horizontal (Left to Right)')}</SelectItem>
                                        <SelectItem value="diagonal">{t('Diagonal (Top-Left to Bottom-Right)')}</SelectItem>
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-muted-foreground">
                                    {t('Applies when background type is gradient')}
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
