import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import MediaPicker from '@/components/MediaPicker';
import { Plus, Trash2, Type, Users } from 'lucide-react';

interface TeamProps {
    data: any;
    getSectionData: (key: string) => any;
    updateSectionData: (key: string, updates: any) => void;
    updateSectionVisibility: (sectionKey: string, visible: boolean) => void;
}

export default function Team({ data, getSectionData, updateSectionData, updateSectionVisibility }: TeamProps) {
    const { t } = useTranslation();
    const team = getSectionData('team');
    const isCtaEnabled = team.show_cta !== false && team.cta_enabled !== false;

    return (
        <div className="space-y-6">
            {/* Team Content Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg shrink-0">
                                <Type className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <CardTitle>{t('Team Content')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{t('Team section title and description')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="team_section_toggle" className="text-sm cursor-pointer">{t('Enable Section')}</Label>
                            <Switch
                                id="team_section_toggle"
                                checked={data?.config_sections?.section_visibility?.team !== false}
                                onCheckedChange={(checked) => updateSectionVisibility('team', checked)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="team_badge_text">{t('Badge / Pill Text')}</Label>
                        <Input
                            id="team_badge_text"
                            value={team.badge_text || ''}
                            onChange={(e) => updateSectionData('team', { badge_text: e.target.value })}
                            placeholder={t('Our People')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="team_title">{t('Team Title')}</Label>
                        <Input
                            id="team_title"
                            value={team.title || ''}
                            onChange={(e) => updateSectionData('team', { title: e.target.value })}
                            placeholder={t('Meet Our Leadership Team')}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="team_subtitle">{t('Team Subtitle')}</Label>
                        <Textarea
                            id="team_subtitle"
                            value={team.subtitle || ''}
                            onChange={(e) => updateSectionData('team', { subtitle: e.target.value })}
                            placeholder={t("We're a diverse team of innovators...")}
                            rows={3}
                            className="resize-none"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Team Members Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg shrink-0">
                            <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                            <CardTitle>{t('Team Members')}</CardTitle>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('Add and manage team member profiles')}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {(team.members || []).map((member: any, index: number) => (
                        <div key={index} className="bg-muted/30 border border-border rounded-xl p-5">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="font-semibold text-foreground flex items-center gap-2">
                                    <span className="w-6 h-6 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                                        {index + 1}
                                    </span>
                                    {t('Member')} {index + 1}
                                </h4>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="text-muted-foreground shrink-0"
                                    onClick={() => {
                                        const newMembers = (team.members || []).filter((_: any, i: number) => i !== index);
                                        updateSectionData('team', { members: newMembers });
                                    }}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor={`member_${index}_name`}>{t('Name')}</Label>
                                    <Input
                                        id={`member_${index}_name`}
                                        value={member.name || ''}
                                        onChange={(e) => {
                                            const newMembers = [...(team.members || [])];
                                            newMembers[index] = { ...newMembers[index], name: e.target.value };
                                            updateSectionData('team', { members: newMembers });
                                        }}
                                        placeholder={t('John Doe')}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`member_${index}_role`}>{t('Role')}</Label>
                                    <Input
                                        id={`member_${index}_role`}
                                        value={member.role || ''}
                                        onChange={(e) => {
                                            const newMembers = [...(team.members || [])];
                                            newMembers[index] = { ...newMembers[index], role: e.target.value };
                                            updateSectionData('team', { members: newMembers });
                                        }}
                                        placeholder={t('CEO & Founder')}
                                    />
                                </div>

                                <div className="space-y-2 sm:col-span-2">
                                    <Label>{t('Profile Image')}</Label>
                                    <MediaPicker
                                        value={member.image || ''}
                                        onChange={(value) => {
                                            const newMembers = [...(team.members || [])];
                                            newMembers[index] = { ...newMembers[index], image: value };
                                            updateSectionData('team', { members: newMembers });
                                        }}
                                        placeholder={t('Select profile image...')}
                                    />
                                </div>

                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor={`member_${index}_bio`}>{t('Bio')}</Label>
                                    <Textarea
                                        id={`member_${index}_bio`}
                                        value={member.bio || ''}
                                        onChange={(e) => {
                                            const newMembers = [...(team.members || [])];
                                            newMembers[index] = { ...newMembers[index], bio: e.target.value };
                                            updateSectionData('team', { members: newMembers });
                                        }}
                                        placeholder={t('Brief description about the team member...')}
                                        rows={2}
                                        className="resize-none"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`member_${index}_linkedin`}>{t('LinkedIn')}</Label>
                                    <Input
                                        id={`member_${index}_linkedin`}
                                        value={member.linkedin || ''}
                                        onChange={(e) => {
                                            const newMembers = [...(team.members || [])];
                                            newMembers[index] = { ...newMembers[index], linkedin: e.target.value };
                                            updateSectionData('team', { members: newMembers });
                                        }}
                                        placeholder="https://linkedin.com/in/..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`member_${index}_twitter`}>{t('Twitter / X')}</Label>
                                    <Input
                                        id={`member_${index}_twitter`}
                                        value={member.twitter || ''}
                                        onChange={(e) => {
                                            const newMembers = [...(team.members || [])];
                                            newMembers[index] = { ...newMembers[index], twitter: e.target.value };
                                            updateSectionData('team', { members: newMembers });
                                        }}
                                        placeholder="https://x.com/..."
                                    />
                                </div>

                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor={`member_${index}_email`}>{t('Email')}</Label>
                                    <Input
                                        id={`member_${index}_email`}
                                        value={member.email || ''}
                                        onChange={(e) => {
                                            const newMembers = [...(team.members || [])];
                                            newMembers[index] = { ...newMembers[index], email: e.target.value };
                                            updateSectionData('team', { members: newMembers });
                                        }}
                                        placeholder="john@company.com"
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
                            const newMembers = [
                                ...(team.members || []),
                                { name: '', role: '', bio: '', image: '', linkedin: '', twitter: '', email: '' },
                            ];
                            updateSectionData('team', { members: newMembers });
                        }}
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        {t('Add Team Member')}
                    </Button>
                </CardContent>
            </Card>

            {/* Join Team CTA Subsection */}
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg shrink-0">
                                <Type className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <CardTitle>{t('Join Team CTA')}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{t('Call-to-action for team recruitment')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="team_cta_toggle" className="text-sm cursor-pointer">{t('Enable CTA')}</Label>
                            <Switch
                                id="team_cta_toggle"
                                checked={isCtaEnabled}
                                onCheckedChange={(checked) =>
                                    updateSectionData('team', { show_cta: Boolean(checked), cta_enabled: Boolean(checked) })
                                }
                            />
                        </div>
                    </div>
                </CardHeader>
                {isCtaEnabled && (
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="team_cta_title">{t('CTA Title')}</Label>
                            <Input
                                id="team_cta_title"
                                value={team.cta_title || ''}
                                onChange={(e) => updateSectionData('team', { cta_title: e.target.value })}
                                placeholder={t('Want to Join Our Team?')}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="team_cta_description">{t('CTA Description')}</Label>
                            <Textarea
                                id="team_cta_description"
                                value={team.cta_description || ''}
                                onChange={(e) => updateSectionData('team', { cta_description: e.target.value })}
                                placeholder={t("We're always looking for talented individuals...")}
                                rows={3}
                                className="resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="team_cta_button_text">{t('Button Text')}</Label>
                                <Input
                                    id="team_cta_button_text"
                                    value={team.cta_button_text || ''}
                                    onChange={(e) => updateSectionData('team', { cta_button_text: e.target.value })}
                                    placeholder={t('View Open Positions')}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="team_cta_button_link">{t('Button Link')}</Label>
                                <Input
                                    id="team_cta_button_link"
                                    value={team.cta_button_link || ''}
                                    onChange={(e) => updateSectionData('team', { cta_button_link: e.target.value })}
                                    placeholder="#contact"
                                />
                            </div>
                        </div>
                    </CardContent>
                )}
            </Card>
        </div>
    );
}
