"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { Order } from "@/lib/types/Order"
import { useMemo } from "react"
import { Product } from "@/lib/types/Product"
import { CartProduct } from "@/lib/types/Cart"
import { Badge } from "@/components/ui/badge"

const chartConfig = {
    set_count: {
        label: "Set Adedi",
        color: "hsl(var(--primary))",
    },
} satisfies ChartConfig

export default function MonthlyProductCount({ orders }: { orders: Order[] }) {

    const aggregatedData = useMemo(() => {
        const dataMap: { [slug: string]: { count: number, name: string } } = {}

        orders.forEach(order => {
            if (!order.cart || order.cart.products.length === 0) {
                return
            }
            
            order.cart.products.forEach((product: CartProduct) => {
                // Handle bundled products
                if (product.bundledProducts && product.bundledProducts.length > 0) {
                    product.bundledProducts.forEach((bundledProduct: Product) => {
                        if (bundledProduct.slug) {
                            const slug = bundledProduct.slug
                            if (!dataMap[slug]) {
                                dataMap[slug] = { 
                                    count: product.quantity || 0, 
                                    name: bundledProduct.name || slug 
                                }
                            } else {
                                dataMap[slug].count += product.quantity || 0
                            }
                        }
                    })
                }
                
                // Handle main products
                if (product.product.slug) {
                    const slug = product.product.slug
                    if (!dataMap[slug]) {
                        dataMap[slug] = { 
                            count: product.quantity || 0, 
                            name: product.product.name || slug 
                        }
                    } else {
                        dataMap[slug].count += product.quantity || 0
                    }
                }
            })
        })

        return Object.keys(dataMap)
            .map(slug => ({
                slug,
                name: dataMap[slug].name,
                set_count: dataMap[slug].count
            }))
            .sort((a, b) => b.set_count - a.set_count) // Sort by count descending
            .slice(0, 20) // Show top 20 products
    }, [orders])

    const totalSets = aggregatedData.reduce((total, item) => total + item.set_count, 0)

    if (aggregatedData.length === 0) {
        return (
            <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                <p>Bu dönemde satılan set bulunamadı</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Summary */}
            <div className="flex flex-wrap gap-2 items-center justify-between">
                <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="text-sm">
                        Toplam: {totalSets} set
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                        {aggregatedData.length} farklı ürün
                    </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                    En çok satan {Math.min(20, aggregatedData.length)} ürün gösteriliyor
                </p>
            </div>

            {/* Chart */}
            <div className="h-[500px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                        data={aggregatedData} 
                        margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis
                            dataKey="slug"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 12 }}
                            angle={-45}
                            textAnchor="end"
                            height={100}
                            interval={0}
                        />
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 12 }}
                        />
                        <ChartTooltip 
                            content={({ active, payload, label }) => {
                                if (active && payload && payload.length) {
                                    const data = payload[0].payload
                                    return (
                                        <div className="bg-background border border-border rounded-lg shadow-lg p-3">
                                            <p className="font-medium">{data.name}</p>
                                            <p className="text-sm text-muted-foreground">Slug: {label}</p>
                                            <p className="text-sm">
                                                <span className="font-medium">{payload[0].value}</span> set satıldı
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Toplam satışın %{((payload[0].value as number / totalSets) * 100).toFixed(1)}'i
                                            </p>
                                        </div>
                                    )
                                }
                                return null
                            }}
                        />
                        <Bar 
                            dataKey="set_count" 
                            fill="hsl(var(--primary))" 
                            radius={[4, 4, 0, 0]}
                            name="Set Adedi"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Top Products Table */}
            <div className="space-y-4">
                <h4 className="font-semibold text-lg">En Çok Satan Ürünler</h4>
                <div className="grid gap-2">
                    {aggregatedData.slice(0, 10).map((item, index) => (
                        <div 
                            key={item.slug} 
                            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full">
                                    <span className="text-sm font-medium text-primary">
                                        {index + 1}
                                    </span>
                                </div>
                                <div>
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">{item.slug}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold">{item.set_count} set</p>
                                <p className="text-sm text-muted-foreground">
                                    %{((item.set_count / totalSets) * 100).toFixed(1)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}