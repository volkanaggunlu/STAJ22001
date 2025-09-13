import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
    BarChart3, 
    Package, 
    ShoppingCart, 
    Plus, 
    Edit3, 
    TrendingUp, 
    Users, 
    DollarSign,
    Calendar,
    Settings,
    FolderTree
} from "lucide-react";
import Link from "next/link";
import EditProductDetailLink from "./EditProductDetailLink";

const AdminPage: React.FC = () => {
    const dashboardCards = [
        {
            title: "İstatistikler",
            description: "Günlük, haftalık ve aylık satış raporları",
            icon: BarChart3,
            href: "/admin/istatistikler",
            color: "bg-blue-500",
            hoverColor: "hover:bg-blue-600"
        },
        {
            title: "Sipariş Yönetimi",
            description: "Tüm siparişleri görüntüle ve yönet",
            icon: ShoppingCart,
            href: "/admin/siparisler",
            color: "bg-green-500",
            hoverColor: "hover:bg-green-600"
        },
        {
            title: "Kategori Yönetimi",
            description: "Ürün kategorilerini oluştur ve düzenle",
            icon: FolderTree,
            href: "/admin/kategoriler",
            color: "bg-teal-500",
            hoverColor: "hover:bg-teal-600"
        },
        {
            title: "Yeni Ürün Ekle",
            description: "Sisteme yeni ürün ekle",
            icon: Plus,
            href: "/admin/urunler",
            color: "bg-purple-500",
            hoverColor: "hover:bg-purple-600"
        },
        {
            title: "Aylık Set Raporu",
            description: "Aylık set türü satış analizi",
            icon: Calendar,
            href: "/admin/istatistikler/aylik-setler",
            color: "bg-orange-500",
            hoverColor: "hover:bg-orange-600"
        }
    ];

    const quickStats = [
        {
            title: "Toplam Satış",
            value: "₺45,231",
            change: "+20.1%",
            icon: DollarSign,
            changeType: "positive"
        },
        {
            title: "Aktif Siparişler",
            value: "127",
            change: "+12%",
            icon: Package,
            changeType: "positive"
        },
        {
            title: "Toplam Müşteri",
            value: "2,847",
            change: "+8.3%",
            icon: Users,
            changeType: "positive"
        },
        {
            title: "Bu Ay Gelir",
            value: "₺89,432",
            change: "+25.6%",
            icon: TrendingUp,
            changeType: "positive"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900/50 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Admin Dashboard
                    </h1>
                    <p className="text-muted-foreground">
                        E-ticaret yönetim panelinize hoş geldiniz
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {quickStats.map((stat, index) => (
                        <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between space-y-0">
                                    <div className="space-y-2">
                                        <p className="text-sm font-medium text-muted-foreground">
                                            {stat.title}
                                        </p>
                                        <p className="text-2xl font-bold">
                                            {stat.value}
                                        </p>
                                        <p className={`text-xs ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                                            {stat.change} geçen aydan
                                        </p>
                                    </div>
                                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                                        <stat.icon className="h-6 w-6 text-primary" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Main Actions */}
                <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {dashboardCards.map((card, index) => (
                        <Link key={index} href={card.href} className="group">
                            <Card className="h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-[1.02]">
                                <CardHeader className="pb-3">
                                    <div className={`w-12 h-12 rounded-lg ${card.color} ${card.hoverColor} transition-colors duration-200 flex items-center justify-center mb-4 group-hover:shadow-lg`}>
                                        <card.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
                                        {card.title}
                                    </CardTitle>
                                    <CardDescription className="text-sm text-muted-foreground">
                                        {card.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="pt-0">
                                    <Button 
                                        variant="ghost" 
                                        className="w-full justify-start p-0 h-auto font-medium text-primary hover:text-primary/80"
                                    >
                                        Aç
                                        <Edit3 className="ml-auto h-4 w-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>

                {/* Product Management */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Settings className="h-5 w-5 text-primary" />
                            Ürün Yönetimi
                        </CardTitle>
                        <CardDescription>
                            Mevcut ürünleri düzenle ve yönet
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <EditProductDetailLink />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default AdminPage;