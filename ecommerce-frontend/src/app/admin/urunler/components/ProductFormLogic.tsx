import { ChangeEvent, FormEvent, useState, useEffect } from 'react'
import { Choice, Product, Variant } from '@/lib/types/Product'
import { sendData } from '@/lib/service'
import { getAllProducts } from '@/ecommerce/products'

export const useProductForm = () => {
    const [product, setProduct] = useState<Product>({
        name: '',
        description: '',
        price: '',
        discountedPrice: '',
        slug: '',
        categories: [],
        stock: -1,
        enabled: true,
        type: 'simple',
        variants: [],
        bundle: { products: [], amount: 0 },
    });
    const [images, setImages] = useState<File[]>([]);
    const [existingProducts, setExistingProducts] = useState<Product[]>([]);

    const [selectedVariantProduct, setSelectedVariantProduct] = useState<string>('');
    const [variantAttributeName, setVariantAttributeName] = useState<string>('');
    const [variantAttributeValue, setVariantAttributeValue] = useState<string>('');
    const [priorVariantChoices, setPriorVariantChoices] = useState<Choice[]>([]);

    const [selectedBundleProduct, setSelectedBundleProduct] = useState<string>('');

    useEffect(() => {
        const fetchExistingProducts = async () => {
            setExistingProducts(await getAllProducts(true));
        }

        if (product.type === 'simple' || product.type === 'bundle') {
            setProduct(prev => ({ ...prev, variants: [] }));
        } else if (product.type === 'simple' || product.type === 'variant') {
            setProduct(prev => ({ ...prev, bundle: { products: [], amount: 0 } }));
        }
        if (product.type === 'variant' || product.type === 'bundle') {
            fetchExistingProducts();
        }
    }, [product.type]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            setImages(Array.from(files));
        }
    };

    const handleAddAttribute = () => {
        if (!selectedVariantProduct || !variantAttributeName || !variantAttributeValue) {
            alert('Please fill in all variant fields');
            return;
        }

        const newChoice: Choice = { name: variantAttributeName, value: variantAttributeValue };

        setPriorVariantChoices(prev => [...prev, { ...newChoice }]);

        setVariantAttributeName('');
        setVariantAttributeValue('');
    };

    const handleAddVariant = () => {
        if (!selectedVariantProduct || priorVariantChoices.length === 0) {
            alert('Please pick a product and add at least one attribute');
            return;
        }

        const newVariant: Variant = {
            product: existingProducts.find(p => p._id === selectedVariantProduct),
            choices: priorVariantChoices.length > 0 ? [...priorVariantChoices] : []
        };

        setProduct(prev => {
            if (!prev.variants) {
                return { ...prev, variants: [newVariant] };
            }
            return {
                ...prev,
                variants: [
                    ...prev.variants,
                    newVariant
                ]
            }
        });

        // Reset variant input fields
        setSelectedVariantProduct('');
        setVariantAttributeName('');
        setVariantAttributeValue('');
        setPriorVariantChoices([]);
    };

    const handleAddBundleProduct = () => {
        if (!selectedBundleProduct) {
            alert('Please pick a product to add it to the bundle');
            return;
        }

        setProduct(prev => {
            if (prev?.bundle?.products.length === 0 || !prev?.bundle?.products) {
                return {
                    ...prev,
                    bundle: {
                        products: [{ ...existingProducts.find(p => p._id === selectedBundleProduct) }],
                        amount: 0
                    }
                }
            }

            return {
                ...prev,
                bundle: {
                    products: [...prev.bundle.products, { ...existingProducts.find(p => p._id === selectedBundleProduct) }],
                    amount: prev.bundle.amount
                }
            }
        });

        setSelectedBundleProduct('');
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData();

        Object.keys(product).forEach(key => {
            if (key === 'categories') {
                formData.append(key, JSON.stringify(product[key]));
            } else if (product.type === 'variant' && key === 'variants') {
                if (product[key] !== undefined) {
                    formData.append(key, JSON.stringify(product[key].map(variant => {
                        return {
                            product: variant.product?._id,
                            choices: variant.choices
                        }
                    })));
                }
            } else if (product.type === 'bundle' && (key === 'bundle' || key === 'amount')) {
                if (product['bundle'] !== undefined) {
                    formData.append(key, JSON.stringify({
                        products: product['bundle'].products.map(product => {
                            return {
                                _id: product._id,
                            }
                        }),
                        amount: product.bundle.amount
                    }));
                }
            } else if (product[key] !== undefined && (key !== 'variants' && key !== 'bundle' && key !== 'amount')) {
                formData.append(key, product[key]);
            }
        });

        images.forEach(image => {
            formData.append('images', image);
        });

        try {
            const response = await sendData('products', formData, 'multipart/form-data');
            console.log('Response:', response);
            if (response && response.product && response.product._id) {
                alert('Product created successfully!');
            } else {
                alert('Check if the product was created successfully...');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while creating the product');
        }
    };

    return {
        product,
        setProduct,
        images,
        existingProducts,
        selectedVariantProduct,
        setSelectedVariantProduct,
        variantAttributeName,
        setVariantAttributeName,
        variantAttributeValue,
        setVariantAttributeValue,
        priorVariantChoices,
        selectedBundleProduct,
        setSelectedBundleProduct,
        handleInputChange,
        handleImageChange,
        handleAddAttribute,
        handleAddVariant,
        handleAddBundleProduct,
        handleSubmit
    };
}; 