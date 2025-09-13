"use client"

import React, { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Product, Variant } from "@/lib/types/Product"
import { cn } from "@/lib/shared/utils"

export default function ColorSelector({ product, selectedColor, onSelectColor }: { product: Product, selectedColor: string, onSelectColor: (color: string) => void }) {
    const uniqueColors = Array.from(new Set(product.variants?.flatMap(variant => variant.choices?.filter(choice => choice.name === 'color').map(choice => choice.value))));

    const handleSelect = (color: string) => {
        onSelectColor(color)
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle>Renk Seçici</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-4 gap-4">
                    {uniqueColors.map((color) => {
                        return (
                            <div key={color} className="flex flex-col items-center">
                                <Button
                                    variant="outline"
                                    className={cn("w-12 h-12 rounded-full p-0 overflow-hidden relative", selectedColor === color && "ring-2 ring-primary ring-offset-2 bg-primary text-primary-foreground")}
                                    style={{ backgroundColor: "#" + color }}
                                    
                                    onClick={() => color && handleSelect(color)}
                                >
                                    {selectedColor === color && (
                                        <Check className="w-6 h-6 text-white absolute inset-0 m-auto" />
                                    )}
                                </Button>
                                {/* <Label
                                    htmlFor={color}
                                    className="mt-2 text-xs text-center"
                                >
                                    {color}
                                </Label> */}
                            </div>
                        )
                    })}
                </div>
                {/* {selectedColor && (
                    <div className="mt-6 text-center">
                        <p className="font-semibold">Seçilen Renk:</p>
                        <div
                            className={cn("w-24 h-24 mx-auto mt-2 rounded-full border-2 border-primary-color", "bg-[#" + selectedColor + "]")}
                        ></div>
                        <p className="mt-2">{selectedColor}</p>
                    </div>
                )} */}
            </CardContent>
        </Card>
    )
}