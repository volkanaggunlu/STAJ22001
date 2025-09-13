"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { Order } from "@/lib/types/Order"
import { useMemo } from "react"

const chartConfig = {
    count: {
        label: "set_count",
        color: "hsl(var(--chart-1))",
    },
} satisfies ChartConfig

export default function DailySetCount({ orders, endDate, startDate }: { orders: Order[], endDate: Date, startDate: Date }) {

    const aggregatedData = useMemo(() => {
        const dateRange = []
        const currentDate = new Date(startDate)

        // Generate the full date range
        while (currentDate <= endDate) {
            dateRange.push(new Date(currentDate).toISOString().split("T")[0])
            currentDate.setDate(currentDate.getDate() + 1)
        }

        const dataMap: { [date: string]: number } = {}

        // Populate dataMap with orders data
        orders.forEach(order => {
            const date = new Date(order.createdAt).toISOString().split('T')[0]
            if (!dataMap[date]) {
                dataMap[date] = 0
            }

            if (!order.cart || order.cart.products.length === 0) {
                return
            }

            order.cart.products.forEach(product => {
                if (!product.product.categories?.some(category => category.category === "setler")) {
                    return;
                }

                if (product.bundledProducts && product.bundledProducts.length > 0) {
                    dataMap[date] += product.bundledProducts.length * product.quantity
                } else {
                    dataMap[date] += product.quantity
                }
            })
        })

        // Populate dateRange with data, defaulting to 0 for missing dates
        return dateRange.map(date => ({
            date,
            set_count: dataMap[date] || 0 // Default to 0 if no data exists for the date
        }))
    }, [orders, startDate, endDate])

    return (
        <div>
            <h3 className="text-4xl font-semibold">00.00'dan 00.00'a Günlük Set Satışı</h3>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart accessibilityLayer data={aggregatedData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        xAxisId="0"
                        dataKey="set_count"
                        tickFormatter={(value) => `${value}`}
                    />
                    <XAxis
                        xAxisId="1"
                        dataKey="date"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => `${new Date(value).getDate()}/${new Date(value).getMonth() + 1}`}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} /> {/* This is the legend, the dot beneath, literally useless rn */}
                    <Bar dataKey="set_count" fill="var(--color-count)" radius={4} />
                </BarChart>
            </ChartContainer>
        </div>
    )
}
