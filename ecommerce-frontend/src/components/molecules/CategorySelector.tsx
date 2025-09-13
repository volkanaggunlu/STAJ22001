"use client"

import { useState, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { X, FolderTree } from "lucide-react";
import { Category, ProductCategory } from '@/lib/types/Product';
import { getRootCategories, getCategoryName, getCategoryPath } from '@/lib/categoryService';

interface CategorySelectorProps {
    selectedCategories: ProductCategory[];
    onCategoryAdd: (category: ProductCategory) => void;
    onCategoryRemove: (categoryId: string) => void;
    disabled?: boolean;
    className?: string;
}

export const CategorySelector = ({
    selectedCategories = [],
    onCategoryAdd,
    onCategoryRemove,
    disabled = false,
    className = ""
}: CategorySelectorProps) => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const fetchedCategories = await getRootCategories();
            setCategories(fetchedCategories);
        } catch (err) {
            setError("Kategoriler yüklenirken hata oluştu");
            console.error("Error loading categories:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCategorySelect = (categoryId: string) => {
        if (!categoryId || categoryId === 'placeholder') return;

        // Check if category is already selected
        const isAlreadySelected = selectedCategories.some(
            cat => (typeof cat.category === 'string' ? cat.category : cat.category._id) === categoryId
        );

        if (isAlreadySelected) {
            return;
        }

        // Add new category with next rank
        const newCategory: ProductCategory = {
            category: categoryId,
            rank: selectedCategories.length + 1
        };

        onCategoryAdd(newCategory);
    };

    const renderCategoryOptions = (cats: Category[], level: number = 0): JSX.Element[] => {
        const options: JSX.Element[] = [];

        cats.forEach(category => {
            const isSelected = selectedCategories.some(
                cat => (typeof cat.category === 'string' ? cat.category : cat.category._id) === category._id
            );

            options.push(
                <SelectItem 
                    key={category._id} 
                    value={category._id}
                    disabled={isSelected}
                    className={level > 0 ? "pl-6" : ""}
                >
                    <span className="flex items-center gap-2">
                        {level > 0 && <span className="text-muted-foreground">└</span>}
                        <span>{category.name}</span>
                        {isSelected && <Badge variant="secondary" className="text-xs">Seçili</Badge>}
                    </span>
                </SelectItem>
            );

            // Add subcategories recursively
            if (category.subcategories && category.subcategories.length > 0) {
                options.push(...renderCategoryOptions(category.subcategories, level + 1));
            }
        });

        return options;
    };

    const getCategoryDisplayName = (category: ProductCategory): string => {
        if (typeof category.category === 'string') {
            return getCategoryName(category.category, categories);
        } else {
            return category.category.name;
        }
    };

    const getCategoryDisplayPath = (category: ProductCategory): string => {
        if (typeof category.category === 'string') {
            return getCategoryPath(category.category, categories);
        } else {
            return category.category.name; // If populated, just show name for now
        }
    };

    if (isLoading) {
        return (
            <div className={`space-y-2 ${className}`}>
                <Label>Kategoriler</Label>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full"></div>
                    <span>Kategoriler yükleniyor...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={`space-y-2 ${className}`}>
                <Label>Kategoriler</Label>
                <div className="text-red-600 text-sm flex items-center gap-2">
                    <span>{error}</span>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={loadCategories}
                    >
                        Tekrar Dene
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className={`space-y-4 ${className}`}>
            <div className="space-y-2">
                <Label className="flex items-center gap-2">
                    <FolderTree className="h-4 w-4" />
                    Kategoriler
                </Label>
                
                <Select
                    value="placeholder"
                    onValueChange={handleCategorySelect}
                    disabled={disabled}
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Kategori seçin..." />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px]">
                        <SelectItem value="placeholder" disabled className="hidden">
                            Kategori seçin...
                        </SelectItem>
                        {categories.length > 0 ? (
                            renderCategoryOptions(categories)
                        ) : (
                            <SelectItem value="no-categories" disabled>
                                Kategori bulunamadı
                            </SelectItem>
                        )}
                    </SelectContent>
                </Select>
            </div>

            {/* Selected Categories */}
            {selectedCategories.length > 0 && (
                <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">
                        Seçili Kategoriler ({selectedCategories.length})
                    </Label>
                    <div className="flex flex-wrap gap-2">
                        {selectedCategories
                            .sort((a, b) => a.rank - b.rank)
                            .map((category, index) => {
                                const categoryId = typeof category.category === 'string' 
                                    ? category.category 
                                    : category.category._id;
                                
                                return (
                                    <Badge 
                                        key={categoryId} 
                                        variant="secondary" 
                                        className="flex items-center gap-1 px-2 py-1"
                                    >
                                        <span className="text-xs font-medium mr-1">
                                            {category.rank}.
                                        </span>
                                        <span title={getCategoryDisplayPath(category)}>
                                            {getCategoryDisplayName(category)}
                                        </span>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                                            onClick={() => onCategoryRemove(categoryId)}
                                            disabled={disabled}
                                        >
                                            <X className="h-3 w-3" />
                                        </Button>
                                    </Badge>
                                );
                            })
                        }
                    </div>
                </div>
            )}

            {/* Empty State */}
            {selectedCategories.length === 0 && (
                <div className="text-sm text-muted-foreground border-2 border-dashed border-muted rounded-lg p-4 text-center">
                    Henüz kategori seçilmedi. Yukarıdan kategori seçip ekleyebilirsiniz.
                </div>
            )}
        </div>
    );
};

export default CategorySelector; 