import DailyOrderCount from "./daily-order-count";
import DailyRevenueChart from "./daily-revenue-chart";
import DailySetCount from "./daily-set-count";
import DateRangePicker from "./date-range-picker";
import { getOrders } from "./service";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Calendar, Info } from "lucide-react";

export default async function Page({
    searchParams,
}: {
    searchParams: { startDate?: string; endDate?: string }
}) {
    let startDate = searchParams.startDate;
    let endDate = searchParams.endDate;

    // Dates must be formatted as 'YYYY-MM-DD'
    if (!startDate && !endDate) {
        // now.
        endDate = new Date().toISOString().split('T')[0];
        // 7 days ago
        startDate = new Date(new Date().setDate(new Date().getDate() - 7)).toISOString().split('T')[0];
    } else if (!startDate) {
        // startDate is not provided, endDate is provided
        // use 2024-01-01 as default startDate
        startDate = '2024-01-01';
    } else if (!endDate) {
        // endDate is not provided, startDate is provided
        // use now as default endDate
        endDate = new Date().toISOString().split('T')[0];
    }

    const orders = await getOrders(startDate!, endDate!);

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Belirsiz tarih';
        return new Date(dateString).toLocaleDateString('tr-TR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900/50 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        İstatistikler & Raporlar
                    </h1>
                    <p className="text-muted-foreground">
                        Satış performansınızı analiz edin ve trendleri takip edin
                    </p>
                </div>

                {/* Date Range Picker */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-primary" />
                            Tarih Aralığı Seçimi
                        </CardTitle>
                        <CardDescription>
                            Analiz etmek istediğiniz tarih aralığını seçin
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DateRangePicker defaultStartDate={startDate} defaultEndDate={endDate} />
                        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                                <Info className="h-4 w-4" />
                                <span className="text-sm">
                                    Seçili dönem: {formatDate(startDate)} - {formatDate(endDate)}
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Charts */}
                <div className="grid gap-6 lg:gap-8">
                    {(startDate !== endDate) ? startDate && endDate && (
                        <>
                            <Card className="border-0 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <BarChart3 className="h-5 w-5 text-primary" />
                                        Günlük Set Satış Grafiği
                                    </CardTitle>
                                    <CardDescription>
                                        Seçili dönemdeki günlük set satış performansı
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <DailySetCount orders={orders} startDate={new Date(startDate)} endDate={new Date(endDate)} />
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <TrendingUp className="h-5 w-5 text-primary" />
                                        Günlük Gelir Analizi
                                    </CardTitle>
                                    <CardDescription>
                                        Seçili dönemdeki günlük gelir trendi ve performansı
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <DailyRevenueChart orders={orders} startDate={new Date(startDate)} endDate={new Date(endDate)} />
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <BarChart3 className="h-5 w-5 text-primary" />
                                        Günlük Sipariş Sayısı
                                    </CardTitle>
                                    <CardDescription>
                                        Seçili dönemdeki günlük sipariş sayıları ve trendler
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <DailyOrderCount orders={orders} startDate={new Date(startDate)} endDate={new Date(endDate)} />
                                </CardContent>
                            </Card>
                        </>
                    ) : startDate && endDate && (
                        // TODO: If the start and end dates are the same, show hourly
                        <>
                            <Card className="border-0 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <BarChart3 className="h-5 w-5 text-primary" />
                                        Günlük Detay Analizi
                                    </CardTitle>
                                    <CardDescription>
                                        {formatDate(startDate)} tarihine ait detaylı analiz
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <DailySetCount orders={orders} startDate={new Date(startDate)} endDate={new Date(endDate)} />
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <TrendingUp className="h-5 w-5 text-primary" />
                                        Gelir Detayları
                                    </CardTitle>
                                    <CardDescription>
                                        {formatDate(startDate)} tarihine ait gelir analizi
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <DailyRevenueChart orders={orders} startDate={new Date(startDate)} endDate={new Date(endDate)} />
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <BarChart3 className="h-5 w-5 text-primary" />
                                        Sipariş Detayları
                                    </CardTitle>
                                    <CardDescription>
                                        {formatDate(startDate)} tarihine ait sipariş analizi
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <DailyOrderCount orders={orders} startDate={new Date(startDate)} endDate={new Date(endDate)} />
                                </CardContent>
                            </Card>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

