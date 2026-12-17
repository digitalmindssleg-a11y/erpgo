import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Share2, Copy, Check, Lock, Link2Off, Globe } from 'lucide-react';

interface ShareInfo {
    is_shared: boolean;
    shared_modules: string[];
    has_password: boolean;
    share_url: string | null;
}

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: {
        id: number;
        name: string;
        share_info?: ShareInfo;
    } | null;
}

const MODULE_OPTIONS = [
    { key: 'overview', label: 'Overview' },
    { key: 'milestones', label: 'Milestones' },
    { key: 'tasks', label: 'Tasks' },
    { key: 'bugs', label: 'Bugs' },
    { key: 'files', label: 'Files' },
    { key: 'team', label: 'Team & Clients' },
    { key: 'activity', label: 'Activity' },
];

export default function ShareModal({ isOpen, onClose, project }: ShareModalProps) {
    const { t } = useTranslation();
    const [selectedModules, setSelectedModules] = useState<string[]>(['overview', 'milestones', 'tasks']);
    const [password, setPassword] = useState('');
    const [removePassword, setRemovePassword] = useState(false);
    const [saving, setSaving] = useState(false);
    const [disabling, setDisabling] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (project) {
            setSelectedModules(
                project.share_info?.shared_modules?.length
                    ? project.share_info.shared_modules
                    : ['overview', 'milestones', 'tasks']
            );
            setPassword('');
            setRemovePassword(false);
            setCopied(false);
        }
    }, [project, isOpen]);

    if (!project) return null;

    const shareUrl = project.share_info?.share_url;
    const isShared = Boolean(project.share_info?.is_shared);
    const hasPassword = Boolean(project.share_info?.has_password);

    const toggleModule = (key: string) => {
        setSelectedModules((prev) =>
            prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
        );
    };

    const handleCopy = async () => {
        if (!shareUrl) return;
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error(t('Failed to copy link.'));
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedModules.length === 0) {
            toast.error(t('Please select at least one module to share.'));
            return;
        }
        setSaving(true);
        router.post(
            route('project.share.store', project.id),
            {
                shared_modules: selectedModules,
                password: password.trim() || null,
                remove_password: removePassword,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setPassword('');
                    setRemovePassword(false);
                },
                onFinish: () => setSaving(false),
            }
        );
    };

    const handleDisable = () => {
        setDisabling(true);
        router.delete(route('project.share.destroy', project.id), {
            preserveScroll: true,
            onSuccess: () => {
                onClose();
            },
            onFinish: () => setDisabling(false),
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Share2 className="h-5 w-5 text-primary" />
                        <span>{t('Share Project')}: {project.name}</span>
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSave} className="space-y-4">
                    {isShared && shareUrl && (
                        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/20 p-3 space-y-2">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                                <Globe className="h-3.5 w-3.5" />
                                <span>{t('Public Share Link')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Input value={shareUrl} readOnly className="h-9 text-xs bg-white dark:bg-zinc-950" />
                                <Button type="button" size="sm" variant="outline" onClick={handleCopy} className="h-9 shrink-0 gap-1.5">
                                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                                    <span>{copied ? t('Copied') : t('Copy')}</span>
                                </Button>
                            </div>
                        </div>
                    )}

                    <div className="space-y-2.5">
                        <Label className="text-sm font-semibold">{t('Select Modules to Share')}</Label>
                        <div className="grid grid-cols-2 gap-2.5">
                            {MODULE_OPTIONS.map((mod) => {
                                const checked = selectedModules.includes(mod.key);
                                return (
                                    <label
                                        key={mod.key}
                                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                                            checked
                                                ? 'border-primary bg-primary/5 text-foreground'
                                                : 'border-border hover:bg-muted/40 text-muted-foreground'
                                        }`}
                                    >
                                        <Checkbox
                                            checked={checked}
                                            onCheckedChange={() => toggleModule(mod.key)}
                                        />
                                        <span>{t(mod.label)}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                        <Label htmlFor="share-password" className="text-sm font-semibold flex items-center gap-1.5">
                            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                            <span>{t('Password Protection (Optional)')}</span>
                        </Label>
                        <Input
                            id="share-password"
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (e.target.value) setRemovePassword(false);
                            }}
                            placeholder={
                                hasPassword
                                    ? t('Leave blank to keep existing password')
                                    : t('Enter optional password')
                            }
                            disabled={removePassword}
                        />
                        {hasPassword && (
                            <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer pt-1">
                                <Checkbox
                                    checked={removePassword}
                                    onCheckedChange={(val) => {
                                        const next = Boolean(val);
                                        setRemovePassword(next);
                                        if (next) setPassword('');
                                    }}
                                />
                                <span>{t('Remove existing password protection')}</span>
                            </label>
                        )}
                    </div>

                    <DialogFooter className="flex flex-wrap items-center justify-between gap-2 pt-2">
                        {isShared ? (
                            <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={handleDisable}
                                disabled={disabling || saving}
                                className="gap-1.5"
                            >
                                <Link2Off className="h-3.5 w-3.5" />
                                <span>{disabling ? t('Disabling...') : t('Disable Sharing')}</span>
                            </Button>
                        ) : (
                            <div />
                        )}
                        <div className="flex items-center gap-2">
                            <Button type="button" variant="outline" onClick={onClose}>
                                {t('Close')}
                            </Button>
                            <Button type="submit" disabled={saving || disabling}>
                                {saving ? t('Saving...') : isShared ? t('Update Share') : t('Enable Share')}
                            </Button>
                        </div>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
