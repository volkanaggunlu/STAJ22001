import { useRouter, usePathname } from 'next/navigation'
import { Order } from "@/lib/types/Order"
import { OrderCard } from "./OrderCard"
import { fetchData } from '@/lib/service'
import SearchInput from '@/components/atoms/SearchInput'
import { useDebounce } from '@/hooks/use-debounce'

interface OrderListProps {
  initialOrders: { 
    items: Order[], 
    meta: { 
      total: number, 
      page: number, 
      limit: number, 
      totalPages: number 
    } 
  }
  currentPage: number
  searchTerm: string
}

export default function OrderList({ initialOrders, currentPage, searchTerm }: OrderListProps) {
  const orders = initialOrders

  // useEffect(() => {
  //   const updateOrders = async () => {
  //     setIsLoading(true)
  //     setError(null)
  //     try {
  //       const newOrders = await fetchData(`order?limit=10&page=${currentPage}&search=${encodeURIComponent(debouncedSearch)}`) as { 
  //         items: Order[], 
  //         meta: { total: number, page: number, limit: number, totalPages: number } 
  //       }
  //       console.log('newOrders:', newOrders)
  //       setOrders(newOrders)
  //       router.push(`${pathname}?page=${currentPage}&search=${encodeURIComponent(debouncedSearch)}`, { scroll: false })
  //     } catch (error) {
  //       console.error('Failed to fetch orders:', error)
  //       setError('Failed to fetch orders. Please try again.')
  //     } finally {
  //       setIsLoading(false)
  //     }
  //   }
  //   updateOrders()
  // }, [currentPage, debouncedSearch, pathname, router])

  if (!orders?.meta?.total) {
    return <div className="text-center">Sipariş Bulunamadı.</div>
  }

  if (!orders?.items?.length && orders?.meta?.total) {
    return <div className="text-center">Lütfen var olan bir sayfa numarası seçiniz.</div>
  }

  return (
    <>
      <div className="space-y-4">
        {orders.items.map((order: Order) => (
          <OrderCard key={order._id} order={order} />
        ))}
      </div>
    </>
  )
}