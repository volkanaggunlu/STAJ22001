'use client'

import { FormEvent } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Package, AlertCircle } from "lucide-react"
import { useProductForm } from './components/ProductFormLogic'
import { BasicProductFields } from './components/BasicProductFields'
import { VariantFields } from './components/VariantFields'
import { BundleFields } from './components/BundleFields'

export default function ProductForm() {
    const {
        product,
        setProduct,
        existingProducts,
        selectedVariantProduct,
        setSelectedVariantProduct,
        variantAttributeName,
        setVariantAttributeName,
        variantAttributeValue,
        setVariantAttributeValue,
        priorVariantChoices,
        selectedBundleProduct,
        setSelectedBundleProduct,
        handleInputChange,
        handleImageChange,
        handleAddAttribute,
        handleAddVariant,
        handleAddBundleProduct,
        handleSubmit
    } = useProductForm();

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900/50 p-4 md:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Yeni Ürün Ekle
                    </h1>
                    <p className="text-muted-foreground">
                        Sisteme yeni bir ürün ekleyin. Gerekli tüm bilgileri doldurun.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Product Information */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Package className="h-5 w-5 text-primary" />
                                Temel Ürün Bilgileri
                            </CardTitle>
                            <CardDescription>
                                Ürününüzün temel bilgilerini girin
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <BasicProductFields
                                product={product}
                                handleInputChange={handleInputChange}
                                handleImageChange={handleImageChange}
                                setProduct={setProduct}
                            />
                        </CardContent>
                    </Card>

                    {/* Product Type Specific Fields */}
                    {product.type === 'variant' && (
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Package className="h-5 w-5 text-primary" />
                                    Varyant Özellikleri
                                </CardTitle>
                                <CardDescription>
                                    Ürün varyantlarını ve özelliklerini tanımlayın
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <VariantFields
                                    product={product}
                                    existingProducts={existingProducts}
                                    selectedVariantProduct={selectedVariantProduct}
                                    setSelectedVariantProduct={setSelectedVariantProduct}
                                    variantAttributeName={variantAttributeName}
                                    setVariantAttributeName={setVariantAttributeName}
                                    variantAttributeValue={variantAttributeValue}
                                    setVariantAttributeValue={setVariantAttributeValue}
                                    priorVariantChoices={priorVariantChoices}
                                    handleAddAttribute={handleAddAttribute}
                                    handleAddVariant={handleAddVariant}
                                />
                            </CardContent>
                        </Card>
                    )}

                    {product.type === 'bundle' && (
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Package className="h-5 w-5 text-primary" />
                                    Paket Ürün Özellikleri
                                </CardTitle>
                                <CardDescription>
                                    Pakete dahil edilecek ürünleri seçin
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <BundleFields
                                    product={product}
                                    existingProducts={existingProducts}
                                    selectedBundleProduct={selectedBundleProduct}
                                    setSelectedBundleProduct={setSelectedBundleProduct}
                                    handleAddBundleProduct={handleAddBundleProduct}
                                    setProduct={setProduct}
                                />
                            </CardContent>
                        </Card>
                    )}

                    {/* Submit Section */}
                    <Card className="border-0 shadow-sm">
                        <CardContent className="pt-6">
                            <div className="flex flex-col space-y-4">
                                <div className="flex items-center gap-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                                    <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-300" />
                                    <span className="text-sm text-yellow-700 dark:text-yellow-300">
                                        Ürünü kaydetmeden önce tüm bilgilerin doğru olduğundan emin olun.
                                    </span>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4 sm:justify-end">
                                    <Button 
                                        type="button" 
                                        variant="outline" 
                                        className="w-full sm:w-auto"
                                        onClick={() => window.history.back()}
                                    >
                                        İptal
                                    </Button>
                                    <Button 
                                        type="submit" 
                                        className="w-full sm:w-auto gap-2 bg-primary hover:bg-primary/90"
                                    >
                                        <Plus className="h-4 w-4" />
                                        Ürünü Kaydet
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </div>
    )
}