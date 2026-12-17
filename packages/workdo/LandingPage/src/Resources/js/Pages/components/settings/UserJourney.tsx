import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Calculator, FolderKanban, Store, UserPlus } from 'lucide-react';
import {
    JOURNEY_SECTION_KEYS,
    JourneySectionKey,
    USER_JOURNEY_DEFAULTS,
} from '../userJourneyData';

interface UserJourneySettingsProps {
    data: any;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (sectionKey: string, visible: boolean) => void;
}

const CARD_META: Record<
    JourneySectionKey,
    { icon: React.ComponentType<any>; iconBg: string; iconColor: string }
> = {
    accounting_journey: {
        icon: Calculator,
        iconBg: 'bg-blue-100 dark:bg-blue-900/30',
        iconColor: 'text-blue-600 dark:text-blue-400',
    },
    pos_journey: {
        icon: Store,
        iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
        iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    projects_journey: {
        icon: FolderKanban,
        iconBg: 'bg-purple-100 dark:bg-purple-900/30',
        iconColor: 'text-purple-600 dark:text-purple-400',
    },
    onboarding_journey: {
        icon: UserPlus,
        iconBg: 'bg-amber-100 dark:bg-amber-900/30',
        iconColor: 'text-amber-600 dark:text-amber-400',
    },
};

export default function UserJourney({
    data,
    getSectionData,
    updateSectionData,
    updateSectionVisibility,
}: UserJourneySettingsProps) {
    const { t } = useTranslation();

    return (
        <div className="space-y-6">
            {JOURNEY_SECTION_KEYS.map((key) => {
                const defaults = USER_JOURNEY_DEFAULTS[key];
                const section = getSectionData(key);
                const isVisible = data.config_sections?.section_visibility?.[key] !== false;
                const meta = CARD_META[key];
                const Icon = meta.icon;

                return (
                    <Card key={key}>
                        <CardHeader>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg shrink-0 ${meta.iconBg}`}>
                                        <Icon className={`h-5 w-5 ${meta.iconColor}`} />
                                    </div>
                                    <div>
                                        <CardTitle>{t(defaults.tabLabel)}</CardTitle>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {t('Configure title, subtitle, and visibility for this user journey')}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label htmlFor={`${key}_toggle`} className="text-sm cursor-pointer">
                                        {t('Enable Section')}
                                    </Label>
                                    <Switch
                                        id={`${key}_toggle`}
                                        checked={isVisible}
                                        onCheckedChange={(checked) => updateSectionVisibility(key, checked)}
                                    />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor={`${key}_badge`}>{t('Badge / Pill Text')}</Label>
                                <Input
                                    id={`${key}_badge`}
                                    value={section.badge_text ?? defaults.badge_text}
                                    onChange={(e) => updateSectionData(key, { badge_text: e.target.value })}
                                    placeholder={defaults.badge_text}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={`${key}_title`}>{t('Section Title')}</Label>
                                <Input
                                    id={`${key}_title`}
                                    value={section.title ?? defaults.title}
                                    onChange={(e) => updateSectionData(key, { title: e.target.value })}
                                    placeholder={defaults.title}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={`${key}_subtitle`}>{t('Section Subtitle')}</Label>
                                <Textarea
                                    id={`${key}_subtitle`}
                                    value={section.subtitle ?? defaults.subtitle}
                                    onChange={(e) => updateSectionData(key, { subtitle: e.target.value })}
                                    placeholder={defaults.subtitle}
                                    rows={3}
                                    className="resize-none"
                                />
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
