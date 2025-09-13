"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { Order } from "@/lib/types/Order"
import { useMemo } from "react"

const chartConfig = {
    count: {
        label: "payment_amount",
        color: "hsl(var(--chart-1))",
    },
} satisfies ChartConfig

export default function DailyOrderCount({ orders, startDate, endDate }: { orders: Order[], startDate: Date, endDate: Date }) {

    const aggregatedData = useMemo(() => {
        const dateRange = []
        const currentDate = new Date(startDate)

        // Generate the full date range
        while (currentDate <= endDate) {
            dateRange.push(new Date(currentDate).toISOString().split("T")[0])
            currentDate.setDate(currentDate.getDate() + 1)
        }

        // Map orders to their respective dates
        const dataMap: { [date: string]: number } = {}
        orders.forEach(order => {
            const date = new Date(order.createdAt).toISOString().split("T")[0]
            if (!dataMap[date]) {
                dataMap[date] = 0
            }
            dataMap[date] += 1
        })

        // Populate the date range with data, defaulting to 0
        return dateRange.map(date => ({
            date,
            order_count: dataMap[date] || 0 // Use 0 if no data exists for the date
        }))
    }, [orders, startDate, endDate])


    return (
        <div>
            <h3 className="text-4xl font-semibold">00.00'dan 00.00'a Günlük Sipariş Sayısı</h3>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart accessibilityLayer data={aggregatedData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        xAxisId="0"
                        dataKey="order_count"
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
                    <Bar dataKey="order_count" fill="var(--color-count)" radius={4} />
                </BarChart>
            </ChartContainer>
        </div>
    )

}