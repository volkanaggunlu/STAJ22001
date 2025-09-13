import { Category } from './types/Product';
import { API_BASE_URL } from './client-constants';

// Client-side cookie helper function
const getCookie = (name: string): string | null => {
    if (typeof window === 'undefined') {
        console.log('getCookie: Running on server side');
        return null;
    }
    
    console.log('getCookie: Looking for cookie:', name);
    console.log('getCookie: All cookies:', document.cookie);
    
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
        const cookieValue = parts.pop()?.split(';').shift() || null;
        console.log(`getCookie: Found ${name}:`, cookieValue);
        return cookieValue;
    }
    console.log(`getCookie: ${name} not found`);
    return null;
};

// Client-side category service functions
export const getAllCategories = async (): Promise<Category[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/categories`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) {
            throw new Error('Failed to fetch categories');
        }
        
        const data = await response.json();
        return data.categories || [];
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
};

export const getRootCategories = async (): Promise<Category[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/categories/root`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) {
            throw new Error('Failed to fetch root categories');
        }
        
        const data = await response.json();
        return data.categories || [];
    } catch (error) {
        console.error('Error fetching root categories:', error);
        return [];
    }
};

export const getCategoryById = async (id: string): Promise<Category | null> => {
    try {
        const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) {
            throw new Error('Failed to fetch category');
        }
        
        const data = await response.json();
        return data.category || null;
    } catch (error) {
        console.error('Error fetching category by ID:', error);
        return null;
    }
};

export const getCategoryBySlug = async (slug: string): Promise<Category | null> => {
    try {
        const response = await fetch(`${API_BASE_URL}/categories/slug/${slug}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) {
            throw new Error('Failed to fetch category');
        }
        
        const data = await response.json();
        return data.category || null;
    } catch (error) {
        console.error('Error fetching category by slug:', error);
        return null;
    }
};

// Admin category endpoints (auth required)
const getAuthHeaders = () => {
    // Get token from session_token cookie
    const token = getCookie('session_token');
    const sessionId = getCookie('session_id');
    const trackCookie = getCookie('trackCookie');
    
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...(sessionId && trackCookie && { 'Cookie': `session_id=${sessionId}; trackCookie=${trackCookie}` })
    };
};

export const createCategory = async (categoryData: Partial<Category>): Promise<Category | null> => {
    try {
        console.log('Creating category with data:', categoryData);
        console.log('API_BASE_URL:', API_BASE_URL);
        
        const url = `${API_BASE_URL}/categories`;
        console.log('Request URL:', url);
        
        const headers = getAuthHeaders();
        console.log('Request headers:', headers);
        
        const response = await fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify(categoryData),
        });
        
        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Response error text:', errorText);
            throw new Error(`Failed to create category: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('Response data:', data);
        console.log('data.category:', data.category);
        console.log('data.data:', data.data);
        
        // Try different response structures
        let createdCategory = null;
        if (data.category) {
            createdCategory = data.category;
        } else if (data.data) {
            createdCategory = data.data;
        } else if (data._id) {
            // If the response is the category object itself
            createdCategory = data;
        }
        
        console.log('Extracted category:', createdCategory);
        
        if (!createdCategory) {
            console.warn('No category found in response, but request was successful');
            // Return a minimal category object if structure is unknown
            return { _id: 'unknown', name: categoryData.name || 'Unknown', slug: categoryData.slug || 'unknown' } as Category;
        }
        
        return createdCategory;
    } catch (error) {
        console.error('Error creating category:', error);
        console.error('Full error details:', {
            message: (error as Error).message,
            stack: (error as Error).stack,
            name: (error as Error).name
        });
        return null;
    }
};

export const updateCategory = async (id: string, categoryData: Partial<Category>): Promise<Category | null> => {
    try {
        console.log('Updating category:', id, 'with data:', categoryData);
        
        const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(categoryData),
        });
        
        console.log('Update response status:', response.status);
        console.log('Update response ok:', response.ok);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Update response error text:', errorText);
            throw new Error(`Failed to update category: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('Update response data:', data);
        
        // Try different response structures
        let updatedCategory = null;
        if (data.category) {
            updatedCategory = data.category;
        } else if (data.data) {
            updatedCategory = data.data;
        } else if (data._id) {
            // If the response is the category object itself
            updatedCategory = data;
        }
        
        console.log('Extracted updated category:', updatedCategory);
        
        if (!updatedCategory) {
            console.warn('No category found in update response, but request was successful');
            // Return a minimal category object if structure is unknown
            return { _id: id, name: categoryData.name || 'Unknown', slug: categoryData.slug || 'unknown' } as Category;
        }
        
        return updatedCategory;
    } catch (error) {
        console.error('Error updating category:', error);
        console.error('Full error details:', {
            message: (error as Error).message,
            stack: (error as Error).stack,
            name: (error as Error).name
        });
        return null;
    }
};

export const deleteCategory = async (id: string): Promise<boolean> => {
    try {
        const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete category');
        }
        
        return true;
    } catch (error) {
        console.error('Error deleting category:', error);
        return false;
    }
};

// Helper functions for category operations
export const getCategoryName = (categoryId: string, categories: Category[]): string => {
    const findCategory = (cats: Category[], id: string): Category | null => {
        for (const cat of cats) {
            if (cat._id === id) return cat;
            if (cat.subcategories) {
                const found = findCategory(cat.subcategories, id);
                if (found) return found;
            }
        }
        return null;
    };

    const category = findCategory(categories, categoryId);
    return category?.name || categoryId;
};

export const getCategoryPath = (categoryId: string, categories: Category[]): string => {
    const findCategoryPath = (cats: Category[], id: string, path: string[] = []): string[] | null => {
        for (const cat of cats) {
            const currentPath = [...path, cat.name];
            if (cat._id === id) return currentPath;
            if (cat.subcategories) {
                const found = findCategoryPath(cat.subcategories, id, currentPath);
                if (found) return found;
            }
        }
        return null;
    };

    const path = findCategoryPath(categories, categoryId);
    return path ? path.join(' > ') : categoryId;
};

export const flattenCategories = (categories: Category[]): Category[] => {
    const flattened: Category[] = [];
    
    const flatten = (cats: Category[], level: number = 0) => {
        cats.forEach(cat => {
            flattened.push({
                ...cat,
                name: '└ '.repeat(level) + cat.name // Add indentation for hierarchy
            });
            if (cat.subcategories) {
                flatten(cat.subcategories, level + 1);
            }
        });
    };

    flatten(categories);
    return flattened;
}; 