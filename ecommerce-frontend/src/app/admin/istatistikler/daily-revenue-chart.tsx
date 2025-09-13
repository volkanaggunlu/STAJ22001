"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent,
} from "@/components/ui/chart"
import { Order } from "@/lib/types/Order"
import { useMemo } from "react"

const chartConfig = {
    count: {
        label: "payment_amount",
        color: "hsl(var(--chart-1))",
    },
} satisfies ChartConfig

export default function DailyRevenueChart({
    orders,
    startDate,
    endDate,
}: {
    orders: Order[]
    startDate: Date
    endDate: Date
}) {
    const aggregatedData = useMemo(() => {
        // Generate all dates in the range
        const dateRange = []
        const currentDate = new Date(startDate)

        while (currentDate <= endDate) {
            dateRange.push(new Date(currentDate).toISOString().split("T")[0])
            currentDate.setDate(currentDate.getDate() + 1)
        }

        // Aggregate orders into a map
        const dataMap: { [date: string]: number } = {}
        orders.forEach((order) => {
            const date = new Date(order.createdAt).toISOString().split("T")[0]
            dataMap[date] = (dataMap[date] || 0) + order.payment_amount
        })

        // Ensure all dates are included, filling missing dates with 0
        return dateRange.map((date) => ({
            date,
            payment_amount: Math.round((dataMap[date] || 0) / 100),
        }))
    }, [orders, startDate, endDate])

    return (
        <div>
            <h3 className="text-4xl font-semibold">00.00'dan 00.00'a Günlük Ciro</h3>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart accessibilityLayer data={aggregatedData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        xAxisId="0"
                        dataKey="payment_amount"
                        tickFormatter={(value) => `${value}₺`}
                    />
                    <XAxis
                        xAxisId="1"
                        dataKey="date"
                        tickLine={false}
                        tickMargin={2}
                        axisLine={false}
                        tickFormatter={(value) => `${new Date(value).getDate()}/${new Date(value).getMonth() + 1}`}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="payment_amount" fill="var(--color-count)" radius={4} />
                </BarChart>
            </ChartContainer>
        </div>
    )
}
