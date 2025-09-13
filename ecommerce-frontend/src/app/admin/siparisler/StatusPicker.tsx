"use client"
import { useState } from "react"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue, SelectSeparator } from "@/components/ui/select"
import { statusTexts, statusColors } from "./definitions"
import { Status } from "@/lib/types/Status"
import { Order } from "@/lib/types/Order"

export default function StatusPicker({ status, handleChange, isPending, className }: { status: Status, handleChange: (value: string) => void, isPending: boolean, className?: string }) {

    return (
        <div className={className}>
            <Select value={status} onValueChange={handleChange} disabled={isPending}>
                <SelectTrigger className={`${statusColors[status]} px-2 py-1 rounded-md`}>
                    <SelectValue>{statusTexts[status]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                    {Object.keys(statusTexts).map((key) => (
                        <div key={key}>
                            {key != "pending" && <SelectSeparator />}
                            <SelectItem disabled={status != "pending" && key=="paid"} key={key} value={key} className={`${statusColors[key as Status]} `}>
                                {statusTexts[key as Status]}
                            </SelectItem>
                        </div>
                    ))}
                </SelectContent >
            </Select>
        </div>
    )
}