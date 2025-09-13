"use client"
import React from "react"
import { Product } from "@/lib/types/Product"
import ProductCard from "../molecules/ProductCard"
import { cn } from "@/lib/shared/utils"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

interface ProductShowcaseProps {
  products: Product[]
  title: string
  subtext?: string
  expanded?: boolean
}

const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  products,
  title,
  subtext,
}) => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h1
          className={cn(
            "text-xl md:text-2xl font-bold text-center",
            subtext ? "" : "mb-4"
          )}
        >
          {title}
        </h1>
        {subtext && (
          <h4 className="text-sm md:text-xl text-center mb-8 text-muted-foreground">
            {subtext}
          </h4>
        )}
        
        {products.length > 0 ? (
          <Carousel className="relative" opts={{align: "start", slidesToScroll:1}}>
            <CarouselContent className="ml-1 pr-4">
              {products.map(
                (product) =>
                  !product.isSubVariant && (
                    <CarouselItem
                      key={product._id}
                      className="px-2 basis-[95%] sm:basis-[75%] md:basis-[60%] lg:basis-[45%] xl:basis-[33.33%] 2xl:basis-[25%]"
                    >
                      <ProductCard product={product} />
                    </CarouselItem>
                  )
              )}
            </CarouselContent>

            <CarouselPrevious className="left-0 -translate-y-1/2 top-1/2 absolute z-10" />
            <CarouselNext className="right-0 -translate-y-1/2 top-1/2 absolute z-10" />
          </Carousel>
        ) : (
          <p className="text-center text-lg text-muted-foreground mt-10">
            Uygun Ürün Bulunamadı
          </p>
        )}
      </div>
    </section>
  )
}

export default ProductShowcase
