import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, ArrowRight } from 'lucide-react';
import SharedLayout from './SharedLayout';

interface SharedPasswordProps {
    token: string;
    project: {
        name:string
    };
}

export default function SharedPassword({ token, project }: SharedPasswordProps) {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors } = useForm({
        password: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('project.shared.verify', token));
    };

    return (
        <SharedLayout>
            <div className="min-h-screen flex items-center justify-center p-4">
                <Card className="w-full max-w-md shadow-lg border-slate-200 dark:border-zinc-800">
                    <CardHeader className="text-center space-y-3">
                        <div className="mx-auto w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                            <Lock className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-xl font-bold">{project?.name}</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">
                                {t('This shared project is password protected. Enter the password to continue.')}
                            </p>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="shared-project-password">{t('Password')}</Label>
                                <Input
                                    id="shared-project-password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder={t('Enter password')}
                                    autoFocus
                                />
                                {errors.password && (
                                    <p className="text-xs text-red-600 dark:text-red-400">{errors.password}</p>
                                )}
                            </div>

                            <Button type="submit" disabled={processing} className="w-full gap-2">
                                <span>{processing ? t('Verifying...') : t('Unlock Project')}</span>
                                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </SharedLayout>
    );
}
