"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import ProductDropdown from "@/components/molecules/ProductDropdown"
import { getAllProducts } from "@/ecommerce/products"
import { Product } from "@/lib/types/Product"
import { Edit3, Package, Loader2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function EditProductDetailLink() {
    const [products, setProducts] = useState<Product[]>([])
    const [slug, setSlug] = useState<string>("")
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function getProducts() {
            try {
                setIsLoading(true)
                const _products = await getAllProducts()
                setProducts(_products)
            } catch (error) {
                console.error("Ürünler yüklenirken hata oluştu:", error)
            } finally {
                setIsLoading(false)
            }
        }
        getProducts()
    }, [])

    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Ürünler yükleniyor...</span>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                <div className="flex-1 space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Düzenlenecek Ürünü Seçin
                    </label>
                    <ProductDropdown 
                        products={products} 
                        onSelect={setSlug} 
                        slug={slug}
                    />
                </div>
                <div className="w-full sm:w-auto">
                    {slug ? (
                        <Link href={`/admin/urunler/${slug}`}>
                            <Button 
                                className="w-full sm:w-auto gap-2 bg-primary hover:bg-primary/90 transition-colors"
                                size="default"
                            >
                                <Edit3 className="h-4 w-4" />
                                Ürünü Düzenle
                            </Button>
                        </Link>
                    ) : (
                        <Button 
                            disabled 
                            className="w-full sm:w-auto gap-2"
                            size="default"
                        >
                            <Package className="h-4 w-4" />
                            Önce Ürün Seçin
                        </Button>
                    )}
                </div>
            </div>
            
            {slug && (
                <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                        <Package className="h-4 w-4" />
                        <span className="text-sm font-medium">
                            Seçili ürün: {products.find(p => p.slug === slug)?.name || slug}
                        </span>
                    </div>
                </div>
            )}
        </div>
    )
}