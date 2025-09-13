import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Product } from '@/lib/types/Product'

interface BundleFieldsProps {
    product: Product;
    existingProducts: Product[];
    selectedBundleProduct: string;
    setSelectedBundleProduct: (value: string) => void;
    handleAddBundleProduct: () => void;
    setProduct: React.Dispatch<React.SetStateAction<Product>>;
}

export const BundleFields = ({
    product,
    existingProducts,
    selectedBundleProduct,
    setSelectedBundleProduct,
    handleAddBundleProduct,
    setProduct
}: BundleFieldsProps) => {
    if (product.type !== 'bundle') {
        return null;
    }

    return (
        <div className="space-y-4">
            <Label>Bundle Products</Label>
            <Select value={selectedBundleProduct} onValueChange={setSelectedBundleProduct}>
                <SelectTrigger>
                    <SelectValue placeholder="Select existing product" />
                </SelectTrigger>
                <SelectContent>
                    {existingProducts.map(prod => (
                        <SelectItem key={prod._id} value={prod._id ? prod._id : "Something is wrong with the product."}>{prod.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Button type="button" onClick={handleAddBundleProduct}>Add Product</Button>

            {product?.bundle?.products && product.bundle.products.length > 0 && (
                <div className="mt-4">
                    <h3 className="font-semibold">Added Products:</h3>
                    <ul className="list-disc pl-5">
                        {product.bundle.products.map((product, index) => (
                            <li key={index}>
                                (Product ID: {product._id} - Name: {product.name})
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div>
                <Label htmlFor="amount">Bundle Pick Amount</Label>
                <Input
                    id="amount"
                    name="amount"
                    type="number"
                    value={product?.bundle?.amount}
                    max={product?.bundle?.products.length}
                    onChange={e => setProduct({ 
                      ...product, 
                      bundle: { 
                        products: product?.bundle?.products ?? [],
                        amount: Number(e.target.value) 
                      } 
                    })}
                    required
                />
            </div>
        </div>
    );
}; 