"use server";
import { fetchData } from "@/lib/service";
import { Product } from "@/lib/types/Product";
import { PagedReviews, Review, ReviewStats } from "@/lib/types/Review";

export const getAllProducts = async (allProducts: boolean = false): Promise<Product[]> => {

    const products = await fetchData(!allProducts ? "products/nonSubVariant/" : "products/");

    return products.products;
};

export const getProductBySlug = async (slug: string): Promise<Product> => {
    const product = await fetchData(`products/slug/${slug}`);

    return product.product;
}

export const getProductsByCategory = async (category: string): Promise<Product[]> => {
    const products = await fetchData(`products/nonSubVariant/category/${category}`);
    return products.products;
}

export const getReviewsBySlug = async (slug: string, page: number = 1, showAll: boolean = false): Promise<PagedReviews> => {
    const reviews = await fetchData(`review/${slug}?page=${page}&showAll=${showAll}`);

    return reviews;
}

export const getReviewStatsBySlug = async (slug: string): Promise<ReviewStats> => {
    const reviewStats = await fetchData(`review/stats/${slug}`);

    return reviewStats;
}