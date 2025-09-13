import { ChangeEvent } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Product, ProductCategory } from '@/lib/types/Product'
import { getDiscountedPrice, getFullPrice } from '@/lib/shared/utils'
import CategorySelector from '@/components/molecules/CategorySelector'

interface BasicProductFieldsProps {
    product: Product;
    handleInputChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    handleImageChange: (e: ChangeEvent<HTMLInputElement>) => void;
    setProduct: React.Dispatch<React.SetStateAction<Product>>;
}

export const BasicProductFields = ({
    product,
    handleInputChange,
    handleImageChange,
    setProduct
}: BasicProductFieldsProps) => {
    
    const handleCategoryAdd = (category: ProductCategory) => {
        const currentCategories = product.categories || [];
        setProduct(prev => ({
            ...prev,
            categories: [...currentCategories, category]
        }));
    };

    const handleCategoryRemove = (categoryId: string) => {
        const currentCategories = product.categories || [];
        const updatedCategories = currentCategories.filter(cat => {
            const catId = typeof cat.category === 'string' ? cat.category : cat.category._id;
            return catId !== categoryId;
        });
        
        // Re-rank remaining categories
        const reRankedCategories = updatedCategories.map((cat, index) => ({
            ...cat,
            rank: index + 1
        }));
        
        setProduct(prev => ({
            ...prev,
            categories: reRankedCategories
        }));
    };

    return (
        <>
            <div>
                <Label htmlFor="name">Ürün Adı</Label>
                <Input
                    id="name"
                    name="name"
                    value={product.name || ''}
                    onChange={handleInputChange}
                    required
                    minLength={3}
                    maxLength={100}
                    placeholder="Ürün adını girin..."
                />
            </div>

            <div>
                <Label htmlFor="description">Açıklama</Label>
                <Textarea
                    id="description"
                    name="description"
                    value={product.description || ''}
                    onChange={handleInputChange}
                    minLength={10}
                    maxLength={3500}
                    placeholder="Ürün açıklamasını girin..."
                    rows={4}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="price">Fiyat (TL)</Label>
                    <Input
                        id="price"
                        name="price"
                        type="text"
                        value={getFullPrice(product)}
                        onChange={handleInputChange}
                        required
                        placeholder="0.00"
                    />
                </div>

                <div>
                    <Label htmlFor="discountedPrice">İndirimli Fiyat (TL)</Label>
                    <Input
                        id="discountedPrice"
                        name="discountedPrice"
                        type="text"
                        value={getDiscountedPrice(product)}
                        onChange={handleInputChange}
                        placeholder="0.00"
                    />
                </div>
            </div>

            <div>
                <Label htmlFor="slug">Slug (URL Dostu Ad)</Label>
                <Input
                    id="slug"
                    name="slug"
                    value={product.slug || ''}
                    onChange={handleInputChange}
                    placeholder="urun-adi-url-dostu"
                />
            </div>

            {/* NEW: Category Selector Component */}
            <CategorySelector
                selectedCategories={product.categories || []}
                onCategoryAdd={handleCategoryAdd}
                onCategoryRemove={handleCategoryRemove}
            />

            <div>
                <Label htmlFor="images">Ürün Görselleri</Label>
                <Input
                    id="images"
                    name="images"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                    required
                />
                <p className="text-sm text-muted-foreground mt-1">
                    Birden fazla görsel seçebilirsiniz. (JPG, PNG, WebP)
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="stock">Stok Miktarı</Label>
                    <Input
                        id="stock"
                        name="stock"
                        type="number"
                        value={product.stock || ''}
                        onChange={handleInputChange}
                        required
                        min="0"
                        placeholder="0"
                    />
                </div>

                <div>
                    <Label htmlFor="type">Ürün Tipi</Label>
                    <Select 
                        name="type" 
                        value={product.type || 'simple'} 
                        onValueChange={(value) => setProduct(prev => ({ ...prev, type: value }))}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Ürün tipini seçin" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="simple">Basit Ürün</SelectItem>
                            <SelectItem value="variant">Varyant Ürün</SelectItem>
                            <SelectItem value="bundle">Paket Ürün</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center space-x-2">
                    <Switch
                        id="enabled"
                        checked={product.enabled ?? true}
                        onCheckedChange={(checked) => setProduct(prev => ({ ...prev, enabled: checked }))}
                    />
                    <Label htmlFor="enabled">Ürün Aktif</Label>
                </div>

                <div className="flex items-center space-x-2">
                    <Switch
                        id="isSubVariant"
                        checked={product.isSubVariant ?? false}
                        onCheckedChange={(checked) => setProduct(prev => ({ ...prev, isSubVariant: checked }))}
                    />
                    <Label htmlFor="isSubVariant">Alt Varyant</Label>
                </div>
            </div>
        </>
    );
}; 