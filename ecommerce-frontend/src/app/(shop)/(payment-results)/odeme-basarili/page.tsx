import { getOrder } from "@/ecommerce/orders";
import OdemeBasarili from "./OdemeBasarili";

export default async function Page({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { id: string }
}) {
  const fetchedOrder = await getOrder(searchParams.id)

  return (
    <OdemeBasarili fetchedOrder={fetchedOrder} />
  )
}