"use client";

import { Product } from "@/lib/types/Product";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Label } from "recharts";



export default function ProductDropdown({ products, onSelect, slug }: { products: Product[], onSelect: (product: string) => void , slug: string}) {

    return (
        <div className="w-full max-w-xs space-y-2">
            <Label>Ürün</Label>
            <Select
                value={slug}
                onValueChange={onSelect}
            >
                <SelectTrigger id="urun" className="w-full h-full border-2 rounded-md">
                    <SelectValue placeholder={"Ürün Seç"} />
                </SelectTrigger>
                <SelectContent className="w-full">
                    {products.map((product) => (
                        product.slug && <SelectItem key={product.slug} value={product.slug} className="py-4">
                            {product.name} - {product.slug}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )

}

