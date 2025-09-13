"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import redirectHard from "@/lib/redirectHard";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function DateRangePicker({defaultStartDate, defaultEndDate}: {defaultStartDate?: string, defaultEndDate?: string}) {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const pathname = usePathname();

    useEffect(() => {
        if (defaultStartDate) setStartDate(defaultStartDate);
        if (defaultEndDate) setEndDate(defaultEndDate);
    }, [defaultStartDate, defaultEndDate]);

    return (
        <div className="flex flex-row">
            <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            <Button onClick={() => {
                console.log({ startDate, endDate });
                redirectHard(`${pathname}?startDate=${startDate}&endDate=${endDate}`)
            }
            }>Filtrele</Button>
        </div>
    );
}