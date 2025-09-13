import { fetchData } from "@/lib/service"
import { Order } from "@/lib/types/Order";

export const getOrders = async (startDate: string, endDate: string): Promise<Order[]> => {
    const orders = fetchData(`order/get-by-date?startDate=${startDate}&endDate=${endDate}`);
    return orders;
}
