import { useState, useMemo, useEffect, useRef } from 'react';
import { Head, usePage, router, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { PerPageSelector } from '@/components/ui/per-page-selector';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import BadgeUI from '@/components/badge-ui';
import { Plus, Package, Tag, Warehouse as WarehouseIcon, Hash, ShoppingCart, Download, Barcode, Camera } from "lucide-react";
import { getImagePath } from '@/utils/helpers';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Pagination } from "@/components/ui/pagination";
import { SearchInput } from "@/components/ui/search-input";
import { Separator } from "@/components/ui/separator";
import NoRecordsFound from '@/components/no-records-found';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface StockItem {
    id: number;
    name: string;
    sku: string;
    image?: string | null;
    total_quantity: number;
}

interface Warehouse {
    id: number;
    name: string;
}

interface StockIndexProps {
    stocks: {
        data: StockItem[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    all_stocks: StockItem[];
    warehouses: Warehouse[];
    auth: {
        user: {
            permissions: string[];
        };
    };
}

interface StockFilters {
    name: string;
}

export default function Index() {
    const { t } = useTranslation();
    const { stocks, all_stocks, warehouses, auth } = usePage<StockIndexProps>().props;
    const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);

    const [filters, setFilters] = useState<StockFilters>({
        name: urlParams.get('name') || ''
    });

    const [perPage] = useState(urlParams.get('per_page') || '10');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<StockItem | null>(null);
    const [skuInput, setSkuInput] = useState('');
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const [isCameraReady, setIsCameraReady] = useState(false);
    const [scannerError, setScannerError] = useState<string | null>(null);
    const [cameraPermissionDenied, setCameraPermissionDenied] = useState(false);
    const [scannerRetryKey, setScannerRetryKey] = useState(0);
    const [scanFeedback, setScanFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const lastScanRef = useRef<{ code: string; time: number }>({ code: '', time: 0 });
    const stocksRef = useRef<StockItem[]>(all_stocks);

    useEffect(() => {
        stocksRef.current = all_stocks;
    }, [all_stocks]);

    const { data, setData, post, processing, errors, reset } = useForm({
        product_id: '',
        warehouse_id: '',
        quantity: ''
    });

    const renderImage = (value: string) => {
        if (!value) {
            return (
                <div className="w-12 h-12 rounded-lg bg-gray-100 border dark:bg-gray-700 dark:border-gray-600 flex items-center justify-center">
                    <Package className="w-5 h-5 text-gray-300 dark:text-gray-500" />
                </div>
            );
        }
        const isImg = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(value);
        const url = getImagePath(value);
        return isImg ? (
            <div className="relative w-12 h-12">
                <img
                    src={url}
                    alt="Image"
                    className="w-12 h-12 rounded-lg object-cover border shadow-sm hover:scale-110 transition-transform duration-300 cursor-pointer"
                    onClick={() => window.open(url, '_blank')}
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const fallback = target.nextElementSibling as HTMLElement;
                        if (fallback) fallback.classList.remove('hidden');
                    }}
                />
                <div className="hidden w-12 h-12 rounded-lg bg-gray-100 border flex items-center justify-center dark:bg-gray-700">
                    <Package className="w-5 h-5 text-gray-400" />
                </div>
            </div>
        ) : (
            <div
                className="w-12 h-12 rounded-lg bg-gray-100 border dark:bg-gray-700 flex items-center justify-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                onClick={() => {
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = value.split('/').pop() || 'file';
                    link.click();
                }}
            >
                <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
        );
    };

    const handleFilter = () => {
        router.get(route('product-service.stock.index'), { ...filters, per_page: perPage }, {
            preserveState: true,
            replace: true
        });
    };

    const openModal = (item: StockItem) => {
        setSelectedItem(item);
        setData('product_id', item.id.toString());
        setIsModalOpen(true);
    };

    const findStockBySku = (rawSku: string) => {
        const trimmed = rawSku.trim();
        if (!trimmed) return undefined;
        const normalized = trimmed.toLowerCase();
        return stocksRef.current.find(
            (item) => item.sku === trimmed || item.sku?.toLowerCase() === normalized
        );
    };

    const handleSkuInput = (value: string) => {
        setSkuInput(value);
        const matchedItem = findStockBySku(value);
        if (matchedItem) {
            setSkuInput('');
            openModal(matchedItem);
        }
    };

    const handleSkuKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const matchedItem = findStockBySku(skuInput);
        if (matchedItem) {
            setSkuInput('');
            openModal(matchedItem);
        } else if (skuInput.trim()) {
            toast.error(`${t('No product found for SKU')}: ${skuInput.trim()}`);
        }
    };

    const stopCameraStream = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
    };

    const requestCameraPermission = async () => {
        setScannerError(null);
        setCameraPermissionDenied(false);
        setIsCameraReady(false);
        setScanFeedback(null);
        setIsScannerOpen(true);

        if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
            setScannerError(t('Camera access is not supported in this browser.'));
            return;
        }

        try {
            setIsCameraReady(true);
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: { ideal: 'environment' },
                },
                audio: false,
            });

            stopCameraStream();
            streamRef.current = stream;
            setScannerError(null);
            setCameraPermissionDenied(false);
            setScannerRetryKey((prev) => prev + 1);
        } catch (err: any) {
            setIsCameraReady(false);
            const permissionError =
                err?.name === 'NotAllowedError' ||
                err?.name === 'PermissionDeniedError' ||
                err?.name === 'SecurityError';

            setCameraPermissionDenied(permissionError);
            setScannerError(
                permissionError
                    ? t('Camera permission was blocked. Please allow camera access in your browser site settings.')
                    : err?.name === 'NotFoundError'
                        ? t('No camera was found on this device.')
                        : err?.name === 'NotReadableError'
                            ? t('Camera is already in use by another application.')
                            : t('Unable to access camera. Please check your device camera and try again.')
            );
        }
    };

    useEffect(() => {
        if (!isScannerOpen) {
            stopCameraStream();
            setScannerError(null);
            setCameraPermissionDenied(false);
            setScanFeedback(null);
            setIsCameraReady(false);
            return;
        }

        let cancelled = false;
        let scanInterval: ReturnType<typeof setInterval> | null = null;

        const initializeScanner = async () => {
            const stream = streamRef.current;
            if (!stream || !videoRef.current) return;

            const video = videoRef.current;
            video.srcObject = stream;

            try {
                await video.play();
                if (cancelled) return;
                setIsCameraReady(true);
            } catch (error) {
                toast.error('Video playback error:' + error);
                setIsCameraReady(false);
                setScannerError(t('Unable to start camera preview.'));
                return;
            }

            if (cancelled) return;

            const BarcodeDetectorCtor = (window as any).BarcodeDetector;
            if (!BarcodeDetectorCtor) {
                setScannerError(
                    t('Live barcode auto-detection is not supported in this browser. Please enter the SKU manually.')
                );
                return;
            }

            const detector = new BarcodeDetectorCtor({
                formats: [
                    'ean_13',
                    'ean_8',
                    'code_128',
                    'code_39',
                    'upc_a',
                    'upc_e',
                    'qr_code',
                ],
            });

            scanInterval = setInterval(async () => {
                if (cancelled || !videoRef.current || videoRef.current.readyState < 2) {
                    return;
                }

                try {
                    const barcodes = await detector.detect(videoRef.current);
                    const rawCode = barcodes?.[0]?.rawValue?.trim();
                    if (!rawCode) return;

                    const now = Date.now();
                    if (rawCode === lastScanRef.current.code && now - lastScanRef.current.time < 1500) {
                        return;
                    }
                    lastScanRef.current = { code: rawCode, time: now };

                    const matchedItem = findStockBySku(rawCode);
                    if (matchedItem) {
                        setIsScannerOpen(false);
                        openModal(matchedItem);
                    } else {
                        setScanFeedback({
                            type: 'error',
                            message: `${t('No product found for SKU')}: ${rawCode}`,
                        });
                    }
                } catch (error) {
                    toast.error('Barcode detection error:' + error);
                }
            }, 250);
        };

        initializeScanner();

        return () => {
            cancelled = true;
            if (scanInterval) {
                clearInterval(scanInterval);
            }
        };
    }, [isScannerOpen, scannerRetryKey]);

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedItem(null);
        reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('product-service.stock.store'), {
            onSuccess: () => {
                closeModal();
            }
        });
    };

    const tableColumns = [
        {
            key: 'name',
            header: t('Product'),
            sortable: false,
            render: (value: string, item: StockItem) => (
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 flex-shrink-0 overflow-hidden rounded-lg">
                        {renderImage(item.image || '')}
                    </div>
                    <div className="min-w-0">
                        <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">{value}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                            <Tag className="h-3 w-3 flex-shrink-0" />
                            {item.sku}
                        </p>
                    </div>
                </div>
            )
        },
        {
            key: 'sku',
            header: t('SKU'),
            sortable: false,
            render: (value: string) => (
                <BadgeUI className="bg-blue-50 text-blue-600 ring-blue-200 dark:bg-blue-950 dark:text-blue-400 dark:ring-blue-800">
                    {value}
                </BadgeUI>
            )
        },
        {
            key: 'total_quantity',
            header: t('Quantity'),
            sortable: false,
            render: (value: number) => (
                <BadgeUI className="bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:ring-blue-800" icon={ShoppingCart}>
                    {Math.floor(value) || 0}
                </BadgeUI>
            )
        },
        {
            key: 'actions',
            header: t('Actions'),
            render: (_: any, item: StockItem) => (
                <div className="flex gap-1">
                    <TooltipProvider>
                        <Tooltip delayDuration={0}>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                    onClick={() => openModal(item)}
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{t('Add Stock')}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
            )
        }
    ];

    return (
        <TooltipProvider>
            <AuthenticatedLayout
                breadcrumbs={[
                    { label: t('Product & Service'), url: route('product-service.items.index'), onClick: () => router.visit(route('product-service.items.index')) },
                    { label: t('Product Stock') }
                ]}
                pageTitle={t('Product Stock')}
                pageDescription={t('Manage and update product stock quantities.')}
                backUrl={route('product-service.items.index')}
            >
                <Head title={t('Product Stock')} />

                <Card className="shadow-sm dark:border-gray-700">
                    {/* Search & Controls */}
                    <CardContent className="p-4 border-b bg-gray-50/50 dark:bg-gray-800/50">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="w-full sm:flex-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                <div className="w-full sm:max-w-xs">
                                    <SearchInput
                                        value={filters.name}
                                        onChange={(value) => setFilters({ ...filters, name: value })}
                                        onSearch={handleFilter}
                                        placeholder={t('Search by name...')}
                                    />
                                </div>
                                <div className="relative w-full sm:max-w-xs">
                                    <Barcode className="absolute start-3 top-3 h-4 w-4 text-slate-400 dark:text-zinc-400" />
                                    <Input
                                        placeholder={t('Add Stock by SKU')}
                                        className="ps-10 pe-10 h-10 bg-white dark:bg-zinc-950 border-slate-200 dark:border-zinc-800 rounded-xl"
                                        value={skuInput}
                                        onChange={(e) => handleSkuInput(e.target.value)}
                                        onKeyDown={handleSkuKeyDown}
                                    />
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <button
                                                type="button"
                                                onClick={requestCameraPermission}
                                                aria-label={t('Scan Barcode with Camera')}
                                                className="absolute end-1.5 top-1.5 h-7 w-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary/60 hover:bg-primary/10 dark:text-zinc-400 dark:hover:text-primary/40 transition-colors cursor-pointer"
                                            >
                                                <Camera className="h-4 w-4" />
                                            </button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            {t('Scan Barcode with Camera')}
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                            </div>
                            <div className="w-full sm:w-auto flex items-center gap-2">
                                <PerPageSelector
                                    routeName="product-service.stock.index"
                                    filters={filters}
                                />
                            </div>
                        </div>
                    </CardContent>

                    {/* Table */}
                    <CardContent className="p-0">
                        <div className="overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 max-h-[70vh] rounded-none w-full min-w-0">
                            <DataTable
                                data={stocks.data}
                                columns={tableColumns}
                                className="rounded-none"
                                emptyState={
                                    <NoRecordsFound
                                        icon={Package}
                                        title={t('No stock found')}
                                        description={t('No product stock records available.')}
                                        hasFilters={!!filters.name}
                                        className="h-auto"
                                    />
                                }
                            />
                        </div>
                    </CardContent>

                    {/* Pagination */}
                    <CardContent className="p-2.5 sm:px-4 sm:py-3 border-t bg-gray-50/30 dark:bg-gray-800/30 dark:border-gray-700">
                        <Pagination
                            data={stocks}
                            routeName="product-service.stock.index"
                            filters={{ ...filters, per_page: perPage }}
                        />
                    </CardContent>
                </Card>

            </AuthenticatedLayout>

            {/* Add Stock Modal */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 dark:bg-primary/20">
                                <Package className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <DialogTitle className="text-lg font-bold">{t('Add Stock')}</DialogTitle>
                                <p className="text-xs text-muted-foreground mt-0.5">{t('Add quantity to warehouse')}</p>
                            </div>
                        </div>
                    </DialogHeader>

                    <Separator />

                    <form onSubmit={handleSubmit} className="space-y-4 pt-1">
                        {/* Product info — read only */}
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 space-y-2">
                            <div className="flex items-center gap-2">
                                <Package className="h-4 w-4 text-primary flex-shrink-0" />
                                <div className="min-w-0">
                                    <p className="text-xs text-muted-foreground">{t('Product Name')}</p>
                                    <p className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">{selectedItem?.name || ''}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Tag className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-muted-foreground">{t('SKU')}</p>
                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{selectedItem?.sku || ''}</p>
                                </div>
                            </div>
                        </div>

                        {/* Warehouse */}
                        <div className="space-y-1.5">
                            <Label htmlFor="warehouse_id" className="text-sm font-medium flex items-center gap-1.5">
                                <WarehouseIcon className="h-3.5 w-3.5 text-muted-foreground" />
                                {t('Warehouse')}
                            </Label>
                            <Select value={data.warehouse_id} onValueChange={(value) => setData('warehouse_id', value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder={t('Select warehouse')} />
                                </SelectTrigger>
                                <SelectContent>
                                    {warehouses.map((warehouse) => (
                                        <SelectItem key={warehouse.id} value={warehouse.id.toString()}>
                                            {warehouse.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.warehouse_id && <p className="text-xs text-red-600">{errors.warehouse_id}</p>}
                        </div>

                        {/* Quantity */}
                        <div className="space-y-1.5">
                            <Label htmlFor="quantity" className="text-sm font-medium flex items-center gap-1.5">
                                <Hash className="h-3.5 w-3.5 text-muted-foreground" />
                                {t('Quantity')}
                            </Label>
                            <Input
                                id="quantity"
                                type="number"
                                min="0"
                                step="1"
                                value={data.quantity}
                                onChange={(e) => setData('quantity', e.target.value)}
                                placeholder={t('Enter quantity')}
                                className="text-center font-semibold text-lg h-11"
                            />
                            {errors.quantity && <p className="text-xs text-red-600">{errors.quantity}</p>}
                        </div>

                        <Separator />

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={closeModal}>
                                {t('Cancel')}
                            </Button>
                            <Button type="submit" disabled={processing} className="gap-2">
                                <Plus className="h-4 w-4" />
                                {processing ? t('Creating...') : t('Add Stock')}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Camera Barcode Scanner Modal */}
            <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Camera className="h-5 w-5 text-primary" />
                            <span>{t('Scan Barcode / SKU')}</span>
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-3">
                        {isCameraReady && <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black border border-slate-200 dark:border-zinc-800">
                            <video
                                ref={videoRef}
                                playsInline
                                muted
                                autoPlay
                                className="h-full w-full object-cover"
                            />
                            {isCameraReady && !scannerError && (
                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                    <div className="h-28 w-56 rounded-xl border-2 border-primary/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]" />
                                </div>
                            )}
                        </div>}

                        {scannerError && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-3 py-2.5 text-xs text-rose-700 dark:text-rose-300 space-y-2">
                                <div>{scannerError}</div>
                                {cameraPermissionDenied && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        onClick={requestCameraPermission}
                                        className="h-8 text-xs font-semibold gap-1.5"
                                    >
                                        <Camera className="h-3.5 w-3.5" />
                                        <span>{t('Allow Camera Permission')}</span>
                                    </Button>
                                )}
                            </div>
                        )}

                        {scanFeedback && (
                            <div
                                className={`rounded-xl border px-3 py-2 text-xs font-medium ${
                                    scanFeedback.type === 'success'
                                        ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                                        : 'border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300'
                                }`}
                            >
                                {scanFeedback.message}
                            </div>
                        )}

                        <p className="text-xs text-slate-500 dark:text-zinc-400">
                            {t('Point your camera at a product barcode or QR code to open the Add Stock modal.')}
                        </p>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setIsScannerOpen(false)}>
                            {t('Close')}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </TooltipProvider>
    );
}
