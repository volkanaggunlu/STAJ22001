import OrderList from "./OrderList"
import { fetchData } from "@/lib/service"
import { Order } from "@/lib/types/Order"
import Pagination from "./Pagination"
import SearchOrders from "./SearchOrders"
import Filters from "./Filters"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Clock, CheckCircle, AlertCircle, ShoppingCart } from "lucide-react"

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: { page?: string; search?: string, note?: string, pending?: string, giftee?: string, couponed?: string }
}) {
  const currentPage = Number(searchParams.page) || 1
  const searchTerm = searchParams.search || ''
  const showOnlyNotes = searchParams.note === 'true'
  const showOnlyPending = searchParams.pending === 'true'
  const showOnlyGiftee = searchParams.giftee === 'true'
  const showOnlyCouponed = searchParams.couponed === 'true'
  
  let orders = await fetchData(`order?limit=10&page=${currentPage}&search=${encodeURIComponent(searchTerm)}&notes=${showOnlyNotes}&pending=${showOnlyPending}&giftee=${showOnlyGiftee}&couponed=${showOnlyCouponed}`) as { 
    items: Order[], 
    meta: { 
      total: number, 
      page: number, 
      limit: number, 
      totalPages: number 
    }
  }

  // Mock stats - gerçek verileri backend'den almak daha iyi olur
  const stats = [
    {
      title: "Toplam Sipariş",
      value: orders?.meta?.total || 0,
      icon: ShoppingCart,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20"
    },
    {
      title: "Bekleyen Siparişler",
      value: orders?.items?.filter(order => order.status === 'pending').length || 0,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20"
    },
    {
      title: "Tamamlanan",
      value: orders?.items?.filter(order => order.status === 'completed').length || 0,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20"
    },
    {
      title: "Ödeme Bekleyen",
      value: orders?.items?.filter(order => order.status === 'pending_payment').length || 0,
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-900/20"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900/50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Sipariş Yönetimi
          </h1>
          <p className="text-muted-foreground">
            Tüm siparişleri görüntüleyin, yönetin ve durumlarını güncelleyin
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`h-12 w-12 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Sipariş Filtreleri
            </CardTitle>
            <CardDescription>
              Siparişleri filtreleyerek istediğiniz kriterlere göre görüntüleyin
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <SearchOrders />
            <Filters
              initialShowOnlyNotes={showOnlyNotes}
              initialShowOnlyPending={showOnlyPending}
              initialShowOnlyGiftee={showOnlyGiftee}
              initialShowOnlyCouponed={showOnlyCouponed}
            />
          </CardContent>
        </Card>

        {/* Orders List */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Siparişler</CardTitle>
                <CardDescription>
                  Sayfa {currentPage} / {orders?.meta?.totalPages || 1} 
                  {searchTerm && ` - "${searchTerm}" araması`}
                </CardDescription>
              </div>
              <Badge variant="secondary" className="text-sm">
                {orders?.meta?.total || 0} sipariş
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <OrderList 
              initialOrders={orders} 
              currentPage={currentPage} 
              searchTerm={searchTerm}
            />
          </CardContent>
        </Card>

        {/* Pagination */}
        {orders?.meta?.totalPages > 1 && (
          <div className="flex justify-center">
            <Pagination 
              totalPages={orders?.meta?.totalPages} 
              currentPage={currentPage} 
            />
          </div>
        )}
      </div>
    </div>
  )
}