import { Review } from "./Review";

export type Product = {
    [key: string]: any; // Allows indexing with string keys
    _id?: string;
    name?: string;
    description?: string;
    slug?: string;
    price?: string;
    discountedPrice?: string;
    categories?: ProductCategory[];
    images?: { filename: string, url: string; alt: string; show: boolean; _id: string, isThumbnail: boolean, rank: number }[];
    stock?: number;
    fakeStock?: number;
    sku?: string;
    enabled?: boolean;
    type?: string;
    variants?: Variant[];
    isSubVariant?: boolean;
    bundle?: {
        products: Product[];
        amount: number;
    }
}

// Updated Category types for new ObjectId system
export type Category = {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    parent?: string | Category; // Can be ObjectId string or populated Category
    subcategories?: Category[]; // For hierarchical display
    isActive?: boolean;
    rank?: number;
    createdAt?: string;
    updatedAt?: string;
}

// Product-Category relationship (what gets stored in product.categories)
export type ProductCategory = {
    _id?: string;
    category: string | Category; // ObjectId string or populated Category object
    rank: number;
}

// Legacy Category type for backward compatibility (will be removed)
export type LegacyCategory = {
    _id?: string;
    category?: string;
    rank?: number;
}

export type Variant = {
    product?: Product;
    choices?: Choice[]
}

export type Choice = {
    name: string;
    value: string;
}