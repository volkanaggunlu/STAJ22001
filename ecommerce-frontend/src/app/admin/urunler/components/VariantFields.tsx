import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Choice, Product } from '@/lib/types/Product'

interface VariantFieldsProps {
    product: Product;
    existingProducts: Product[];
    selectedVariantProduct: string;
    setSelectedVariantProduct: (value: string) => void;
    variantAttributeName: string;
    setVariantAttributeName: (value: string) => void;
    variantAttributeValue: string;
    setVariantAttributeValue: (value: string) => void;
    priorVariantChoices: Choice[];
    handleAddAttribute: () => void;
    handleAddVariant: () => void;
}

export const VariantFields = ({
    product,
    existingProducts,
    selectedVariantProduct,
    setSelectedVariantProduct,
    variantAttributeName,
    setVariantAttributeName,
    variantAttributeValue,
    setVariantAttributeValue,
    priorVariantChoices,
    handleAddAttribute,
    handleAddVariant
}: VariantFieldsProps) => {
    if (product.type !== 'variant') {
        return null;
    }

    return (
        <div className="space-y-4">
            <Label>Variants</Label>
            <Select value={selectedVariantProduct} onValueChange={setSelectedVariantProduct}>
                <SelectTrigger>
                    <SelectValue placeholder="Select existing product" />
                </SelectTrigger>
                <SelectContent>
                    {existingProducts.map(prod => (
                        <SelectItem key={prod._id} value={prod._id ? prod._id : "Something is wrong with the product."}>{prod.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Input
                placeholder="Attribute name (e.g., color, size)"
                value={variantAttributeName}
                onChange={(e) => setVariantAttributeName(e.target.value)}
            />
            <Input
                placeholder="Attribute value (e.g., red, XL)"
                value={variantAttributeValue}
                onChange={(e) => setVariantAttributeValue(e.target.value)}
            />
            <div>
                <Label>Added Attributes:</Label>
                <ul className="list-disc pl-5">
                    {priorVariantChoices.map((choice, index) => (
                        <li key={index}>{choice.name}: {choice.value}</li>
                    ))}
                </ul>
            </div>
            <div className="gap-8 flex">
                <Button type="button" onClick={handleAddAttribute}>Add Attribute</Button>
                <Button type="button" onClick={handleAddVariant}>Add Variant</Button>
            </div>
            {product?.variants && product.variants.length > 0 && (
                <div className="mt-4">
                    <h3 className="font-semibold">Added Variants:</h3>
                    <ul className="list-disc pl-5">
                        {product?.variants.map((variant, index) => (
                            <li key={index}>
                                {variant.choices && variant.choices.map((item, index) => (
                                    <div key={index}>
                                        {item.name}: {item.value}
                                    </div>
                                ))}
                                (Product ID: {variant?.product?._id} - Name: {variant?.product?.name})
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}; 