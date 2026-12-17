import { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { useDeleteHandler } from '@/hooks/useDeleteHandler';
import AuthenticatedLayout from '@/layouts/authenticated-layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { ConfirmationDialog } from '@/components/ui/confirmation-dialog';
import { SearchInput } from '@/components/ui/search-input';
import { Pagination } from '@/components/ui/pagination';
import { PerPageSelector } from '@/components/ui/per-page-selector';
import NoRecordsFound from '@/components/no-records-found';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Dialog } from '@/components/ui/dialog';
import { Mail, Eye, Trash2, X, MessageSquare } from 'lucide-react';
import ViewContact from './View';

export interface ContactRecord {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    created_at: string;
    updated_at: string;
}

interface IndexProps {
    contacts: {
        data: ContactRecord[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters?: {
        search?: string;
        sort?: string;
        direction?: string;
    };
}

export default function Index({ contacts }: IndexProps) {
    const { t } = useTranslation();
    const { auth } = usePage<{ auth: { user: any } }>().props;
    const urlParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: urlParams.get('search') || '',
    });
    const [perPage] = useState(urlParams.get('per_page') || '10');
    const [sortField, setSortField] = useState(urlParams.get('sort') || '');
    const [sortDirection, setSortDirection] = useState(urlParams.get('direction') || 'asc');

    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [selectedContact, setSelectedContact] = useState<ContactRecord | null>(null);

    const canManage =
        auth.user?.permissions?.includes('manage-contacts') ||
        auth.user?.permissions?.includes('manage-landing-page');

    const { deleteState, openDeleteDialog, closeDeleteDialog, confirmDelete } = useDeleteHandler({
        routeName: 'contacts.destroy',
        defaultMessage: t('Are you sure you want to delete this contact?'),
    });

    const handleFilter = (nextFilters = filters) => {
        router.get(
            route('contacts.index'),
            { ...nextFilters, per_page: perPage, sort: sortField, direction: sortDirection },
            { preserveState: true, replace: true }
        );
    };

    const handleSort = (field: string) => {
        const direction = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
        setSortField(field);
        setSortDirection(direction);
        router.get(
            route('contacts.index'),
            { ...filters, per_page: perPage, sort: field, direction },
            { preserveState: true, replace: true }
        );
    };

    const clearFilters = () => {
        setFilters({ search: '' });
        router.get(route('contacts.index'), { per_page: perPage });
    };

    const handleViewContact = (contact: ContactRecord) => {
        setSelectedContact(contact);
        setViewModalOpen(true);
    };

    const tableColumns = [
        {
            key: 'name',
            header: t('Contact'),
            sortable: true,
            render: (_: string, contact: ContactRecord) => (
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                        <Mail className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">
                            {contact.name}
                        </span>
                        <span className="text-xs text-muted-foreground truncate">
                            {contact.email}
                        </span>
                    </div>
                </div>
            ),
        },
        {
            key: 'subject',
            header: t('Subject'),
            sortable: true,
            render: (value: string) => (
                <span className="text-sm text-gray-700 dark:text-gray-300 line-clamp-1 max-w-md" title={value}>
                    {value}
                </span>
            ),
        },
        {
            key: 'created_at',
            header: t('Submitted At'),
            sortable: true,
            type: 'date',
        },
        ...(canManage
            ? [
                {
                    key: 'actions',
                    header: t('Actions'),
                    className: 'text-right w-[120px]',
                    render: (_: any, contact: ContactRecord) => (
                        <div className="flex justify-end gap-1">
                            <TooltipProvider>
                                {auth.user?.permissions?.includes('view-contacts') && (
                                    <Tooltip delayDuration={0}>
                                        <TooltipTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleViewContact(contact)}
                                                className="h-8 w-8 p-0 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>{t('View Details')}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                )}
                                {auth.user?.permissions?.includes('delete-contacts') && (
                                    <Tooltip delayDuration={0}>
                                        <TooltipTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => openDeleteDialog(contact.id)}
                                                className="h-8 w-8 p-0 text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>{t('Delete')}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                )}
                            </TooltipProvider>
                        </div>
                    ),
                },
            ]
            : []),
    ];

    const hasActiveFilters = !!filters.search;

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                { label: t('Landing Page') },
                { label: t('Contacts') },
            ]}
            pageTitle={t('Manage Contacts')}
            pageDescription={t('View and manage inquiries submitted through your landing page contact form.')}
        >
            <Head title={t('Contacts')} />

            <Card className="shadow-sm">
                <CardContent className="p-2.5 border-b bg-gray-50/50 dark:bg-zinc-900/40 sm:p-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <div className="flex flex-wrap items-center gap-2 flex-1">
                            <div className="w-full sm:max-w-md">
                                <SearchInput
                                    value={filters.search}
                                    onChange={(value) => setFilters({ ...filters, search: value })}
                                    onSearch={() => handleFilter()}
                                    placeholder={t('Search name, email, or subject...')}
                                />
                            </div>
                            {hasActiveFilters && (
                                <Button variant="outline" size="sm" onClick={clearFilters} className="gap-1">
                                    <X className="h-4 w-4" />
                                    {t('Reset')}
                                </Button>
                            )}
                        </div>
                        <div className="flex items-center justify-end gap-3 w-full sm:w-auto">
                            <PerPageSelector
                                routeName="contacts.index"
                                filters={filters}
                            />
                        </div>
                    </div>
                </CardContent>

                <CardContent className="p-0">
                    <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 max-h-[70vh] rounded-none w-full min-w-0">
                        <DataTable
                            data={contacts.data}
                            columns={tableColumns}
                            onSort={handleSort}
                            sortKey={sortField}
                            sortDirection={sortDirection as 'asc' | 'desc'}
                            className="rounded-none shadow-none border-0"
                            emptyState={
                                <NoRecordsFound
                                    icon={MessageSquare}
                                    title={t('No contacts found')}
                                    description={t('No contact inquiries have been submitted yet.')}
                                    hasFilters={hasActiveFilters}
                                    onClearFilters={clearFilters}
                                    className="h-auto"
                                />
                            }
                        />
                    </div>
                </CardContent>

                <CardContent className="p-2.5 border-t bg-gray-50/30 dark:bg-zinc-900/30 sm:px-6 sm:py-3">
                    <Pagination
                        data={contacts}
                        routeName="contacts.index"
                        filters={{ ...filters, per_page: perPage }}
                    />
                </CardContent>
            </Card>

            <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
                {selectedContact && <ViewContact contact={selectedContact} />}
            </Dialog>

            <ConfirmationDialog
                open={deleteState.isOpen}
                onOpenChange={closeDeleteDialog}
                title={t('Delete Contact')}
                message={deleteState.message}
                confirmText={t('Delete')}
                onConfirm={confirmDelete}
                variant="destructive"
            />
        </AuthenticatedLayout>
    );
}
