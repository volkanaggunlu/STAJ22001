"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
    FolderTree, 
    Plus, 
    Edit3, 
    Trash2, 
    Save, 
    X, 
    Search,
    Folder,
    FolderOpen,
    AlertCircle,
    Check
} from "lucide-react";
import Link from "next/link";
import { Category } from '@/lib/types/Product';
import { 
    getAllCategories, 
    createCategory, 
    updateCategory, 
    deleteCategory,
    flattenCategories 
} from '@/lib/categoryService';

export default function CategoryManagement() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [isAddingNew, setIsAddingNew] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        description: '',
        parent: 'none',
        isActive: true,
        rank: 1
    });

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const fetchedCategories = await getAllCategories();
            setCategories(fetchedCategories);
        } catch (err) {
            setError("Kategoriler yüklenirken hata oluştu");
            console.error("Error loading categories:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            slug: '',
            description: '',
            parent: 'none',
            isActive: true,
            rank: 1
        });
        setEditingCategory(null);
        setIsAddingNew(false);
    };

    const handleEdit = (category: Category) => {
        setFormData({
            name: category.name,
            slug: category.slug,
            description: category.description || '',
            parent: category.parent ? (typeof category.parent === 'string' ? category.parent : category.parent._id) : 'none',
            isActive: category.isActive ?? true,
            rank: category.rank || 1
        });
        setEditingCategory(category);
        setIsAddingNew(false);
    };

    const handleAddNew = () => {
        resetForm();
        setIsAddingNew(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        try {
            const categoryData = {
                ...formData,
                parent: formData.parent === 'none' ? undefined : formData.parent
            };

            if (editingCategory) {
                const result = await updateCategory(editingCategory._id, categoryData);
                if (result) {
                    setSuccess("Kategori başarıyla güncellendi");
                    await loadCategories();
                    resetForm();
                } else {
                    setError("Kategori güncellenirken hata oluştu");
                }
            } else {
                const result = await createCategory(categoryData);
                if (result) {
                    setSuccess("Kategori başarıyla oluşturuldu");
                    await loadCategories();
                    resetForm();
                } else {
                    setError("Kategori oluşturulurken hata oluştu");
                }
            }
        } catch (err) {
            setError("İşlem gerçekleştirilirken hata oluştu");
            console.error("Error:", err);
        }
    };

    const handleDelete = async (categoryId: string) => {
        if (!confirm("Bu kategoriyi silmek istediğinizden emin misiniz?")) {
            return;
        }

        try {
            setError(null);
            const success = await deleteCategory(categoryId);
            if (success) {
                setSuccess("Kategori başarıyla silindi");
                await loadCategories();
                if (editingCategory?._id === categoryId) {
                    resetForm();
                }
            } else {
                setError("Kategori silinirken hata oluştu");
            }
        } catch (err) {
            setError("Kategori silinirken hata oluştu");
            console.error("Error:", err);
        }
    };

    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .replace(/ç/g, 'c')
            .replace(/ğ/g, 'g')
            .replace(/ı/g, 'i')
            .replace(/ö/g, 'o')
            .replace(/ş/g, 's')
            .replace(/ü/g, 'u')
            .replace(/[^a-z0-9]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
    };

    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.slug.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const flatCategories = flattenCategories(categories);

    const renderCategoryTree = (cats: Category[], level: number = 0): JSX.Element[] => {
        return cats.map(category => (
            <div key={category._id} className="space-y-2">
                <div className={`flex items-center justify-between p-3 bg-background border rounded-lg hover:bg-muted/50 transition-colors ${level > 0 ? 'ml-6 border-l-2 border-primary/20' : ''}`}>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center">
                            {level > 0 && <div className="w-4 h-4 border-l border-b border-muted-foreground/30 mr-2" />}
                            {category.subcategories && category.subcategories.length > 0 ? (
                                <FolderOpen className="h-4 w-4 text-primary" />
                            ) : (
                                <Folder className="h-4 w-4 text-muted-foreground" />
                            )}
                        </div>
                        <div>
                            <h4 className="font-medium">{category.name}</h4>
                            <p className="text-sm text-muted-foreground">{category.slug}</p>
                        </div>
                        <div className="flex gap-2">
                            <Badge variant={category.isActive ? "default" : "secondary"}>
                                {category.isActive ? "Aktif" : "Pasif"}
                            </Badge>
                            {category.rank && (
                                <Badge variant="outline">Sıra: {category.rank}</Badge>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(category)}
                        >
                            <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(category._id)}
                            className="hover:bg-destructive hover:text-destructive-foreground"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                {category.subcategories && category.subcategories.length > 0 && (
                    <div className="space-y-2">
                        {renderCategoryTree(category.subcategories, level + 1)}
                    </div>
                )}
            </div>
        ));
    };

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900/50 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col space-y-2">
                    <div className="flex items-center gap-2">
                        <Link href="/admin" className="text-muted-foreground hover:text-primary">
                            Admin
                        </Link>
                        <span className="text-muted-foreground">/</span>
                        <span className="font-medium">Kategori Yönetimi</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Kategori Yönetimi
                    </h1>
                    <p className="text-muted-foreground">
                        Ürün kategorilerini oluşturun, düzenleyin ve yönetin
                    </p>
                </div>

                {/* Alert Messages */}
                {error && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-300" />
                        <span className="text-sm text-red-700 dark:text-red-300">{error}</span>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setError(null)}
                            className="ml-auto p-1 h-auto"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                )}

                {success && (
                    <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <Check className="h-4 w-4 text-green-600 dark:text-green-300" />
                        <span className="text-sm text-green-700 dark:text-green-300">{success}</span>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSuccess(null)}
                            className="ml-auto p-1 h-auto"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                )}

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Category Form */}
                    <div className="lg:col-span-1">
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Plus className="h-5 w-5 text-primary" />
                                    {editingCategory ? "Kategori Düzenle" : "Yeni Kategori"}
                                </CardTitle>
                                <CardDescription>
                                    {editingCategory ? "Mevcut kategoriyi düzenleyin" : "Yeni bir kategori oluşturun"}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <Label htmlFor="name">Kategori Adı</Label>
                                        <Input
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => {
                                                const name = e.target.value;
                                                setFormData(prev => ({
                                                    ...prev,
                                                    name,
                                                    slug: generateSlug(name)
                                                }));
                                            }}
                                            placeholder="Kategori adını girin..."
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="slug">Slug (URL)</Label>
                                        <Input
                                            id="slug"
                                            value={formData.slug}
                                            onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                                            placeholder="kategori-slug"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="description">Açıklama</Label>
                                        <Textarea
                                            id="description"
                                            value={formData.description}
                                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                            placeholder="Kategori açıklamasını girin..."
                                            rows={3}
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="parent">Ana Kategori</Label>
                                        <Select
                                            value={formData.parent}
                                            onValueChange={(value) => setFormData(prev => ({ ...prev, parent: value }))}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Ana kategori seçin (opsiyonel)" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="none">Ana Kategori Yok</SelectItem>
                                                {flatCategories
                                                    .filter(cat => editingCategory ? cat._id !== editingCategory._id : true)
                                                    .map(category => (
                                                        <SelectItem key={category._id} value={category._id}>
                                                            {category.name}
                                                        </SelectItem>
                                                    ))
                                                }
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="rank">Sıralama</Label>
                                            <Input
                                                id="rank"
                                                type="number"
                                                value={formData.rank}
                                                onChange={(e) => setFormData(prev => ({ ...prev, rank: parseInt(e.target.value) || 1 }))}
                                                min="1"
                                                placeholder="1"
                                            />
                                        </div>

                                        <div className="flex items-center space-x-2 pt-8">
                                            <input
                                                type="checkbox"
                                                id="isActive"
                                                checked={formData.isActive}
                                                onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                                                className="rounded"
                                            />
                                            <Label htmlFor="isActive">Aktif</Label>
                                        </div>
                                    </div>

                                    <div className="flex gap-2 pt-4">
                                        <Button type="submit" className="flex-1">
                                            <Save className="h-4 w-4 mr-2" />
                                            {editingCategory ? "Güncelle" : "Oluştur"}
                                        </Button>
                                        {(editingCategory || isAddingNew) && (
                                            <Button type="button" variant="outline" onClick={resetForm}>
                                                <X className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Category List */}
                    <div className="lg:col-span-2">
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="flex items-center gap-2">
                                            <FolderTree className="h-5 w-5 text-primary" />
                                            Mevcut Kategoriler
                                        </CardTitle>
                                        <CardDescription>
                                            Sistemdeki tüm kategoriler ({categories.length} adet)
                                        </CardDescription>
                                    </div>
                                    <Button onClick={handleAddNew} size="sm">
                                        <Plus className="h-4 w-4 mr-2" />
                                        Yeni Ekle
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {/* Search */}
                                <div className="mb-6">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="Kategori ara..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-10"
                                        />
                                    </div>
                                </div>

                                {/* Categories */}
                                {isLoading ? (
                                    <div className="flex items-center justify-center py-12">
                                        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                                    </div>
                                ) : filteredCategories.length > 0 ? (
                                    <div className="space-y-3">
                                        {renderCategoryTree(filteredCategories)}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <FolderTree className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                        <p className="text-lg font-medium text-muted-foreground mb-2">
                                            {searchTerm ? "Arama sonucu bulunamadı" : "Henüz kategori yok"}
                                        </p>
                                        <p className="text-sm text-muted-foreground mb-4">
                                            {searchTerm ? "Farklı anahtar kelimeler deneyin" : "İlk kategorinizi oluşturun"}
                                        </p>
                                        {!searchTerm && (
                                            <Button onClick={handleAddNew}>
                                                <Plus className="h-4 w-4 mr-2" />
                                                İlk Kategoriyi Oluştur
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
} 