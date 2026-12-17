import { useTranslation } from 'react-i18next';
import { DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { formatDate } from '@/utils/helpers';
import { Mail, User, Calendar, MessageSquare, FileText } from 'lucide-react';
import type { ContactRecord } from './Index';

interface ViewContactProps {
    contact: ContactRecord;
}

export default function ViewContact({ contact }: ViewContactProps) {
    const { t } = useTranslation();

    return (
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader className="border-b pb-4">
                <div className="flex items-center justify-between pr-6">
                    <DialogTitle className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        {t('Contact Inquiry Details')}
                    </DialogTitle>
                </div>
            </DialogHeader>

            <div className="space-y-6 my-4">
                {/* Sender Banner */}
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/10 border border-blue-200 dark:border-blue-800/50 rounded-xl p-4 sm:p-5 flex items-center justify-between shadow-sm gap-3">
                    <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-300">
                            <User className="h-3.5 w-3.5" />
                            <span>{contact.name}</span>
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-900 dark:text-blue-100 break-all">
                            {contact.email}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-blue-700/80 dark:text-blue-300/80">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{formatDate(contact.created_at)}</span>
                        </div>
                    </div>
                    <div className="bg-blue-500/15 p-2.5 rounded-lg text-blue-600 dark:text-blue-400 flex-shrink-0">
                        <Mail className="h-6 w-6" />
                    </div>
                </div>

                {/* Subject & Message */}
                <div className="space-y-4">
                    <div className="space-y-1.5">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                            <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                            {t('Subject')}
                        </span>
                        <p className="font-semibold text-sm text-gray-900 dark:text-gray-100 bg-muted/40 rounded-lg p-3 border border-border/60">
                            {contact.subject}
                        </p>
                    </div>

                    <div className="space-y-1.5">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                            <MessageSquare className="h-3.5 w-3.5 text-muted-foreground" />
                            {t('Message')}
                        </span>
                        <div className="text-sm text-gray-800 dark:text-gray-200 bg-muted/40 rounded-lg p-3.5 border border-border/60 whitespace-pre-wrap leading-relaxed">
                            {contact.message}
                        </div>
                    </div>
                </div>
            </div>
        </DialogContent>
    );
}
