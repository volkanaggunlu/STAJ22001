"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCategory, Product } from "@/lib/types/Product";
import { cn, formatImageURL } from "@/lib/shared/utils";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";


function ProductButton({ item, isSelected, handleClick, formatImageURL }: { item: Product, isSelected: (product: Product) => boolean, handleClick: (product: Product) => void, formatImageURL: (image: any, slug: string) => string }) {
  const getHardnessLevel = (categories?: ProductCategory[]) => {
    if (categories?.some(category => category.category === "baslangic")) {
      return { text: "BAŞLANGIÇ", color: "bg-green-500" }
    } else if (categories?.some(category => category.category === "kolay")) {
      return { text: "KOLAY", color: "bg-orange-500" }
    } else if (categories?.some(category => category.category === "orta")) {
      return { text: "ORTA", color: "bg-red-500" }
    }
    return null
  }

  const hardnessLevel = getHardnessLevel(item.categories)

  return (
    <Button
      variant="outline"
      className={cn(
        "w-full h-full aspect-square p-0 overflow-hidden relative",
        isSelected(item) && "ring-2 ring-primary ring-offset-2"
      )}
      onClick={() => handleClick(item)}
    >
      <div className="w-full h-full relative">
        {item.images && item.images[0] && item.slug ? (
          <Image
            src={formatImageURL(item.images.find(image => image.isThumbnail) ?? item.images[0], item.slug)}
            alt={item.images[0].alt}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-300 ease-in-out transform hover:scale-110"
          />
        ) : (
          <p>Resim Bulunamadı</p>
        )}
        {hardnessLevel && (
          <span className={`absolute top-2 right-2 ${hardnessLevel.color} text-white px-1 py-1 rounded-full text-xs font-bold`}>
            {hardnessLevel.text}
          </span>
        )}
      </div>
      {isSelected(item) && (
        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
          <Check className="w-8 h-8 text-primary" />
        </div>
      )}
    </Button>
  )
}


export default function ProductSelector({ product, selectedProducts, onSelectProducts }: { product: Product, selectedProducts: Product[], onSelectProducts: (products: Product[]) => void }) {
  const isFixed = product?.bundle?.products.length === product?.bundle?.amount;
  const { toast } = useToast();

  const organizeProductsByCategory = (products: Product[]) => {
    const categories = {
      baslangic: {
        title: "BAŞLANGIÇ SEVİYESİ",
        products: [] as Product[],
        color: "border-green-500"
      },
      kolay: {
        title: "KOLAY SEVİYE",
        products: [] as Product[],
        color: "border-orange-500"
      },
      orta: {
        title: "ORTA SEVİYE",
        products: [] as Product[],
        color: "border-red-500"
      }
    };

    products.forEach(product => {
      product.categories?.forEach(category => {
        if (category.category === "baslangic") {
          categories.baslangic.products.push(product);
        } else if (category.category === "kolay") {
          categories.kolay.products.push(product);
        } else if (category.category === "orta") {
          categories.orta.products.push(product);
        }
      });
    });

    return categories;
  };

  useEffect(() => {
    if (isFixed && product.bundle) {
      onSelectProducts(product.bundle.products);
    }
  }, []);

  const isSelected = (productToCheck: Product) => {
    return selectedProducts.some(
      (selectedProduct) => selectedProduct._id === productToCheck._id
    );
  };

  const handleClick = (p: Product) => {
    if (isSelected(p)) {
      onSelectProducts(
        selectedProducts.filter(
          (selectedProduct) => selectedProduct._id !== p._id
        )
      );
    } else if (
      product.bundle?.amount &&
      selectedProducts.length < product.bundle.amount
    ) {
      onSelectProducts([...selectedProducts, p]);
    } else {
      toast({
        title: "Hata",
        description:
          "Bu paket için maksimum ürün sayısına ulaştınız. Çıkarmak istediğiniz ürüne tıklayın.",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  const remainingSelections =
    (product.bundle?.amount || 0) - selectedProducts.length;

  const renderProductGrid = () => {
    if (product.slug === "0'dan-ustaya-koleksiyonu" && product.bundle?.products) {
      const categorizedProducts = organizeProductsByCategory(product.bundle.products);

      return Object.entries(categorizedProducts).map(([key, category]) => (
        category.products.length > 0 && (
          <div key={key} className="mb-8">
            <h3 className={`text-lg font-semibold mb-4 pb-2 border-b-2 ${category.color}`}>
              {category.title}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {category.products.map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <ProductButton
                    item={item}
                    isSelected={isSelected}
                    handleClick={handleClick}
                    formatImageURL={formatImageURL}
                  />
                  <p className="mt-2 text-sm font-medium text-center truncate w-full">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )
      ));
    }

    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {product?.bundle?.products.map((item, i) => (
          <div key={i} className="flex flex-col items-center">
            <ProductButton
              item={item}
              isSelected={isSelected}
              handleClick={handleClick}
              formatImageURL={formatImageURL}
            />
            <p className="mt-2 text-sm font-medium text-center truncate w-full">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Ürün Seçimi</CardTitle>
        <CardDescription>
          {isFixed
            ? "Bu paketteki ürünler sabittir."
            : `${product.bundle?.amount} ürün seçiniz. Kalan seçim: ${remainingSelections}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {renderProductGrid()}

      </CardContent>
      <CardFooter>
        <div className="w-full">
          <Progress
            value={
              ((selectedProducts.length || 0) /
                (product.bundle?.amount || 1)) *
              100
            }
            className="w-full"
          />
          <p className="text-sm text-muted-foreground mt-2 text-center">
            {selectedProducts.length} / {product.bundle?.amount} ürün seçildi
          </p>
        </div>
      </CardFooter>
    </Card>
  );
}