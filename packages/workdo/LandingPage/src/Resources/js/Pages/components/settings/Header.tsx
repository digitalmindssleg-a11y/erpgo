import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Repeater } from '@/components/ui/repeater';
import { Layout } from 'lucide-react';

interface CustomPage {
    id: number;
    title: string;
    slug: string;
}

interface HeaderProps {
    data: any;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (sectionKey: string, visible: boolean) => void;
    customPages: CustomPage[];
}

export default function Header({ data, getSectionData, updateSectionData, updateSectionVisibility, customPages }: HeaderProps) {
    const { t } = useTranslation();

    const header = getSectionData('header');
    const navigationItems = header.navigation_items || [];
    const currentVariant = header.variant || 'header1';

    const variants = [
        { id: 'floating', name: t('Floating Island'), desc: t('Modern rounded floating pill') },
        { id: 'header1', name: t('Standard'), desc: t('Classic edge-to-edge container') },
        { id: 'header2', name: t('Centered'), desc: t('Balanced split navigation') },
        { id: 'header3', name: t('Minimal'), desc: t('Sleek, slim compact style') },
        { id: 'header4', name: t('Transparent'), desc: t('Translucent dark overlay bar') },
        { id: 'header5', name: t('Gradient'), desc: t('Vibrant brand gradient bar') },
    ];

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg shrink-0">
                                <Layout className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <CardTitle>{t('Header Style & Variants')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {t('Customize header layout variants, behavior, and navigation menu')}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label className="text-sm">{t('Enable Section')}</Label>
                            <Switch
                                checked={data.config_sections?.section_visibility?.header !== false}
                                onCheckedChange={(checked) => updateSectionVisibility('header', checked)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Header Variant Selector */}
                    <div className="space-y-3">
                        <Label className="text-sm font-medium">{t('Header Variant')}</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {variants.map((item) => {
                                const isSelected = currentVariant === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => updateSectionData('header', { variant: item.id })}
                                        className={`p-3.5 rounded-xl border text-left rtl:text-right transition-all cursor-pointer ${
                                            isSelected
                                                ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-sm ring-1 ring-primary'
                                                : 'border-gray-200 dark:border-zinc-700 hover:border-gray-300 dark:hover:border-zinc-600 bg-white dark:bg-zinc-900'
                                        }`}
                                    >
                                        <div className="font-semibold text-sm text-gray-900 dark:text-gray-100 mb-0.5">{item.name}</div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <Separator />

                    {/* Behavior & Display Toggles */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="p-4 rounded-xl border border-gray-200/80 dark:border-zinc-700/60 bg-muted/20 space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="header_sticky" className="font-medium cursor-pointer">{t('Sticky Header')}</Label>
                                <Switch
                                    id="header_sticky"
                                    checked={header.sticky !== false}
                                    onCheckedChange={(checked) => updateSectionData('header', { sticky: Boolean(checked) })}
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">{t('Keep header fixed on top while scrolling')}</p>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-200/80 dark:border-zinc-700/60 bg-muted/20 space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="header_transparent" className="font-medium cursor-pointer">{t('Transparent Header')}</Label>
                                <Switch
                                    id="header_transparent"
                                    checked={header.transparent === true}
                                    onCheckedChange={(checked) => updateSectionData('header', { transparent: Boolean(checked) })}
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">{t('Transparent background at top of the page')}</p>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-200/80 dark:border-zinc-700/60 bg-muted/20 space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="header_blur" className="font-medium cursor-pointer">{t('Backdrop Blur')}</Label>
                                <Switch
                                    id="header_blur"
                                    checked={header.blur_effect !== false}
                                    onCheckedChange={(checked) => updateSectionData('header', { blur_effect: Boolean(checked) })}
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">{t('Glassmorphism frosted glass blur effect')}</p>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-200/80 dark:border-zinc-700/60 bg-muted/20 space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="header_login_toggle" className="font-medium cursor-pointer">{t('Login Button')}</Label>
                                <Switch
                                    id="header_login_toggle"
                                    checked={header.show_login !== false}
                                    onCheckedChange={(checked) => updateSectionData('header', { show_login: Boolean(checked) })}
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">{t('Show login link in header actions')}</p>
                        </div>
                    </div>

                    <Separator />

                    {/* Branding, CTA & Button Style */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="header_company_name">{t('Company Name')}</Label>
                            <Input
                                id="header_company_name"
                                value={header.company_name || ''}
                                onChange={(e) => updateSectionData('header', { company_name: e.target.value })}
                                placeholder={t('ERPGo SaaS')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="header_button_style">{t('Button Style')}</Label>
                            <Select
                                value={header.button_style || 'gradient'}
                                onValueChange={(value) => updateSectionData('header', { button_style: value })}
                            >
                                <SelectTrigger id="header_button_style" className="w-full">
                                    <SelectValue placeholder={t('Select button style')} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="gradient">{t('Modern Gradient')}</SelectItem>
                                    <SelectItem value="solid">{t('Solid Color')}</SelectItem>
                                    <SelectItem value="outline">{t('Outline')}</SelectItem>
                                    <SelectItem value="glass">{t('Glassmorphism')}</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="header_cta_text">{t('Primary CTA Button Text')}</Label>
                            <Input
                                id="header_cta_text"
                                value={header.cta_text || ''}
                                onChange={(e) => updateSectionData('header', { cta_text: e.target.value })}
                                placeholder={t('Get Started')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="header_login_text">{t('Login Button Text')}</Label>
                            <Input
                                id="header_login_text"
                                value={header.login_text || ''}
                                onChange={(e) => updateSectionData('header', { login_text: e.target.value })}
                                placeholder={t('Sign In')}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-gray-200 dark:border-zinc-700 p-4">
                        <div className="space-y-0.5">
                            <Label htmlFor="header_pricing_link" className="cursor-pointer">{t('Enable Pricing Link')}</Label>
                            <p className="text-xs text-muted-foreground">{t('Display pricing page link in header navigation')}</p>
                        </div>
                        <Switch
                            id="header_pricing_link"
                            checked={header.enable_pricing_link !== false}
                            onCheckedChange={(checked) => updateSectionData('header', { enable_pricing_link: checked })}
                        />
                    </div>

                    <div className="space-y-4">
                        <Label>{t('Navigation Menu')}</Label>
                        <Repeater
                            fields={[
                                { name: 'text', label: t('Menu Text'), type: 'text', placeholder: t('Menu Text'), required: true },
                                {
                                    name: 'type',
                                    label: t('Type'),
                                    type: 'select',
                                    options: [
                                        { value: 'link', label: t('Link') },
                                        { value: 'page', label: t('Page') }
                                    ],
                                    required: true
                                },
                                {
                                    name: 'href',
                                    label: t('URL/Page'),
                                    type: 'conditional',
                                    dependsOn: 'type',
                                    conditions: {
                                        link: { type: 'text', placeholder: t('Enter URL (e.g., #features, https://example.com)') },
                                        page: {
                                            type: 'select',
                                            placeholder: t('Select Page'),
                                            options: customPages.map(page => ({ value: `/page/${page.slug}`, label: page.title }))
                                        }
                                    }
                                },
                                {
                                    name: 'target',
                                    label: t('Open in New Tab'),
                                    type: 'checkbox'
                                }
                            ]}
                            value={navigationItems.map((item: any, index: number) => ({
                                id: `header-nav-${index}`,
                                text: item.text || '',
                                type: item.type || 'link',
                                href: item.href || '',
                                target: item.target === '_blank' || item.target === true
                            }))}
                            onChange={(items) => {
                                const navigation_items = items.map(({ id, ...item }) => ({
                                    text: item.text,
                                    type: item.type,
                                    href: item.href,
                                    target: item.target ? '_blank' : '_self'
                                }));
                                updateSectionData('header', { navigation_items });
                            }}
                            addButtonText={t('Add Navigation Item')}
                            deleteTooltipText={t('Delete Navigation Item')}
                            minItems={0}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
