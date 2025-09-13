"use client";
import { useEffect, useState } from "react";

import { getProductsByCategory } from "@/ecommerce/products"
import { Product } from "@/lib/types/Product";
import ProductCard from "@/components/molecules/ProductCard";

export default function RecommendedProducts({ category = "oyuncak-seti" }: { category: string }) {
    const [products, setProducts] = useState<Product[] | null>(null);

    useEffect(() => {
        const fetchAllProducts = async () => {
            const products = await getProductsByCategory(category);

            const shuffledProducts = products.sort(() => 0.5 - Math.random());
            setProducts(shuffledProducts.slice(0, 4));
        }

        fetchAllProducts();
    }, []);

    return (
        products && <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Bunları da beğenebilirsiniz</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {products.map((product, i) => (
                    <ProductCard key={i} product={product} />
                    // <div key={i} className="group">
                    //     <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
                    //         <img
                    //             crossOrigin="anonymous"
                    //             src={formatImageURL(product.images[0], product.slug)}
                    //             alt={product.images[0].alt}
                    //             className="h-full w-full object-cover object-center group-hover:opacity-75"
                    //         />
                    //     </div>
                    //     <h3 className="mt-4 text-sm text-gray-700">{product.name}</h3>
                    //     <div className="flex flex-row gap-4">
                    //     // CONVERT TO USE PRICING UTILS IF YOU UNCOMMENT!!!!!!!
                    //     <p className="mt-1 text-header-four font-medium text-text-color">{product.discountedPrice}</p>
                    //     <p className="mt-1 text-paragraph-text font-medium text-gray-500 line-through">{product.price}</p>
                    //     </div>
                    // </div>
                ))}
            </div>
        </div>
    )
}