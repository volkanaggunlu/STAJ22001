"use client"

import { useDiscount } from "@/hooks/use-discount";
import { useEffect, useState } from "react";

// This component is used to create a space between the header and the rest of the content
export default function HeaderSpacer() {
    const [clientMounted, setClientMounted] = useState(false);
    const { headerNoterOpen } = useDiscount();

    useEffect(() => {
        setClientMounted(true);
    }, [])


        return <div className="h-20" />
    

}