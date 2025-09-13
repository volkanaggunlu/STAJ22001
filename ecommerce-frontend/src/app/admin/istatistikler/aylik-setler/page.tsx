import { getOrders } from "../service";
import MonthlyProductCount from "./monthly-product-count";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Package, TrendingUp, Info, BarChart3, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function Page({
    searchParams,
}: {
    searchParams: { month?: string, year?: string }
}) {
    let month = searchParams.month;
    let year = searchParams.year;

    // Dates must be formatted as 'YYYY-MM-DD'
    const now = new Date();
    if (!month && !year) {
        // Default to current month and year
        month = (now.getMonth() + 1).toString();
        year = now.getFullYear().toString();
    } else if (!month) {
        // Default to current month
        month = (now.getMonth() + 1).toString();
    } else if (!year) {
        // Default to current year
        year = now.getFullYear().toString();
    }
    
    const startDate = `${year}-${month.padStart(2, '0')}-01`
    const endDate = `${year}-${month.padStart(2, '0')}-31`

    const orders = await getOrders(startDate!, endDate!);

    // Calculate statistics
    const totalProducts = orders.reduce((total, order) => {
        return total + (order.cart?.products?.reduce((orderTotal, product) => {
            return orderTotal + (product.quantity || 0);
        }, 0) || 0);
    }, 0);

    const uniqueProducts = new Set();
    orders.forEach(order => {
        order.cart?.products?.forEach(product => {
            if (product.product?.slug) {
                uniqueProducts.add(product.product.slug);
            }
            product.bundledProducts?.forEach(bundled => {
                if (bundled?.slug) {
                    uniqueProducts.add(bundled.slug);
                }
            });
        });
    });

    const monthNames = [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];

    const currentMonth = monthNames[parseInt(month) - 1];
    const years = Array.from({ length: 5 }, (_, i) => now.getFullYear() - i);
    const months = monthNames.map((name, index) => ({ name, value: (index + 1).toString() }));

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900/50 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col space-y-2">
                    <div className="flex items-center gap-2">
                        <Link href="/admin/istatistikler" className="text-muted-foreground hover:text-primary">
                            İstatistikler
                        </Link>
                        <span className="text-muted-foreground">/</span>
                        <span className="font-medium">Aylık Set Raporu</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        {currentMonth} {year} - Set Satış Raporu
                    </h1>
                    <p className="text-muted-foreground">
                        Seçili aydaki set türü satış performansını analiz edin
                    </p>
                </div>

                {/* Period Selector */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-primary" />
                            Dönem Seçimi
                        </CardTitle>
                        <CardDescription>
                            Raporunu görüntülemek istediğiniz ay ve yılı seçin
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {/* Month Selection */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium">Ay Seçimi</label>
                                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                                    {months.map((m) => (
                                        <Link
                                            key={m.value}
                                            href={`?month=${m.value}&year=${year}`}
                                            className={`
                                                px-3 py-2 text-sm rounded-md border text-center transition-colors
                                                ${month === m.value 
                                                    ? 'bg-primary text-primary-foreground border-primary' 
                                                    : 'bg-background hover:bg-muted border-border'
                                                }
                                            `}
                                        >
                                            {m.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Year Selection */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium">Yıl Seçimi</label>
                                <div className="flex flex-wrap gap-2">
                                    {years.map((y) => (
                                        <Link
                                            key={y}
                                            href={`?month=${month}&year=${y}`}
                                            className={`
                                                px-4 py-2 text-sm rounded-md border transition-colors
                                                ${year === y.toString() 
                                                    ? 'bg-primary text-primary-foreground border-primary' 
                                                    : 'bg-background hover:bg-muted border-border'
                                                }
                                            `}
                                        >
                                            {y}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                                <Info className="h-4 w-4" />
                                <span className="text-sm">
                                    Seçili dönem: {currentMonth} {year}
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Statistics Cards */}
                <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Toplam Sipariş
                                    </p>
                                    <p className="text-2xl font-bold">
                                        {orders.length}
                                    </p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                                    <Package className="h-6 w-6 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Toplam Set Adedi
                                    </p>
                                    <p className="text-2xl font-bold">
                                        {totalProducts}
                                    </p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                                    <TrendingUp className="h-6 w-6 text-green-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Farklı Set Türü
                                    </p>
                                    <p className="text-2xl font-bold">
                                        {uniqueProducts.size}
                                    </p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                                    <BarChart3 className="h-6 w-6 text-purple-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Ortalama Set/Sipariş
                                    </p>
                                    <p className="text-2xl font-bold">
                                        {orders.length > 0 ? (totalProducts / orders.length).toFixed(1) : '0'}
                                    </p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center">
                                    <TrendingUp className="h-6 w-6 text-orange-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Chart */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5 text-primary" />
                            Set Türü Satış Dağılımı
                        </CardTitle>
                        <CardDescription>
                            {currentMonth} {year} ayında satılan set türlerinin detaylı analizi
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {orders.length > 0 ? (
            <MonthlyProductCount orders={orders} />
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                                <Package className="h-12 w-12 mb-4" />
                                <p className="text-lg font-medium">Veri Bulunamadı</p>
                                <p className="text-sm">Seçili dönemde hiç sipariş bulunmuyor.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

