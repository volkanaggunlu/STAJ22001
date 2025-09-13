import { getOrder } from "@/ecommerce/orders";
import OdemeBasariliHavale from "./OdemeBasariliHavale";
import { refreshCartSession } from "@/ecommerce/cart";

export default async function Page({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { id: string }
}) {
  const fetchedOrder = await getOrder(searchParams.id)

  return (
    <OdemeBasariliHavale fetchedOrder={fetchedOrder} />
  )
}