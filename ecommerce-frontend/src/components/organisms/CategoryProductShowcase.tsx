import { getProductsByCategory } from "@/ecommerce/products";
import { Product } from "@/lib/types/Product";
import { slugify } from "@/lib/shared/utils";
import ProductCardLateFetch from "@/components/molecules/ProductCardLateFetch";
import BaseSuspense from "../atoms/BaseSuspense";

interface CategoryProductShowcaseProps {
    category: string;
    title?: string;
    subtext?: string;
    expanded?: boolean;
}

const CategoryProductFetchAndDisplay: React.FC<CategoryProductShowcaseProps> = async ({ category, title, subtext, expanded = false }) => {
    let products = await getProductsByCategory(category);
    const slugifiedCategory = slugify(category);

    // Handle case where products is undefined or null
    if (!products || !Array.isArray(products)) {
        console.warn(`No products found for category: ${category}`);
        products = [];
    }

    // Sort products by category rank - updated for new category system
    products = products.sort((a, b) => {
        const aRank = a.categories ? a.categories.find(cat => {
            const categorySlug = typeof cat.category === 'string' ? cat.category : cat.category.slug;
            return slugify(categorySlug) === slugifiedCategory;
        })?.rank ?? 999 : 999;
        
        const bRank = b.categories ? b.categories.find(cat => {
            const categorySlug = typeof cat.category === 'string' ? cat.category : cat.category.slug;
            return slugify(categorySlug) === slugifiedCategory;
        })?.rank ?? 999 : 999;
        
        return aRank - bRank;
    });

    // If no products after filtering, show empty state
    if (products.length === 0) {
        return (
            <div className="text-center py-8 text-muted-foreground">
                Bu kategoride henüz ürün bulunmuyor.
            </div>
        );
    }

    return (
        <div className="grid gap-2 lg:gap-4 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {expanded ? products.map((product: Product) => (
                <ProductCardLateFetch key={product.slug} product={product} />
            )) : products.slice(0, 8).map((product: Product) => (
                <ProductCardLateFetch key={product.slug} product={product} />
            ))}
        </div>
    );
};

const CategoryProductShowcase: React.FC<CategoryProductShowcaseProps> = async ({ category, title, subtext, expanded = false }) => {

    return (
        <BaseSuspense>
            <CategoryProductFetchAndDisplay category={category} title={title} subtext={subtext} expanded={expanded}/>
        </BaseSuspense>
    )
}

export default CategoryProductShowcase;