"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/shared/utils"
import { Product } from "@/lib/types/Product"
import { event } from "@/lib/fpixel"

export default function SizeSelector({ product, selectedSize, onSelectSize }: { product: Product, selectedSize: string, onSelectSize: (size: string) => void }) {
    const sizes = Array.from(new Set(product.variants?.map(variant => variant.choices?.find(choice => choice.name === 'size')?.value!)))
    
    const handleSizeSelect = (size: string) => {
        onSelectSize(size)
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle>Beden Seçici</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-4">
                    {sizes && sizes.map((size) => (
                        <Button
                            key={size}
                            variant="outline"
                            className={cn(
                                "h-12 sm:h-14",
                                selectedSize === size &&
                                "ring-2 ring-primary ring-offset-2 bg-primary text-primary-foreground"
                            )}
                            onClick={() => handleSizeSelect(size)}
                        >
                            {size}
                        </Button>
                    ))}
                </div>
                {/* {selectedSize && (
                    <div className="mt-6 text-center">
                        <p className="font-semibold">Seçilen Beden:</p>
                        <p className="text-lg mt-2">{selectedSize}</p>
                        <p className="text-sm text-muted-foreground">{selectedSize}</p>
                    </div>
                )} */}
            </CardContent>
        </Card>
    )
}