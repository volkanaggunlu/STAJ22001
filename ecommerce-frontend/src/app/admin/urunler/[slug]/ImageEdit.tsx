"use client";

import { ChangeEvent, useState } from "react";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { Product } from "@/lib/types/Product";
import { sendData } from "@/lib/service";
import { formatImageURL } from "@/lib/shared/utils";

export default function ImageEdit({ product, setProduct }: { product: Product, setProduct: React.Dispatch<React.SetStateAction<Product | null>> }) {
    const { slug } = product;
    const [image, setImage] = useState<File | null>(null);
    
    const onSaveNewImage = async () => {
        if (!image) return;
        const formData = new FormData();
        formData.append('image', image);
        try {
            const newImage = await sendData('products/images/' + slug, formData, 'multipart/form-data');
            if (newImage) {
                setProduct(prevProduct => {
                    if (!prevProduct) return null
                    return {
                        ...prevProduct,
                        images: [...(prevProduct.images || []), newImage]
                    }
                })
            }
            alert('Image uploaded successfully')
        } catch (err) {
            console.error(err)
            alert('Failed to upload image')
        }
    }

    const handleRankChange = async (imageId: string, newRank: number) => {
        setProduct(prevProduct => {
            if (!prevProduct) return null
            return {
                ...prevProduct,
                images: prevProduct.images?.map(img =>
                    img._id === imageId ? { ...img, rank: newRank } : img
                )
            }
        })
        await sendData('products/images', { imageId, rank: newRank, slug })
    }

    const handleThumbnailChange = async (imageId: string) => {
        const oldImageId = product?.images?.find(img => img.isThumbnail)?._id
        setProduct(prevProduct => {
            if (!prevProduct) return null
            return {
                ...prevProduct,
                images: prevProduct.images?.map(img => ({
                    ...img,
                    isThumbnail: img._id === imageId
                }))

            }
        })
        await sendData('products/images', { imageId: oldImageId, isThumbnail: false, slug })
        await sendData('products/images', { imageId, isThumbnail: true, slug })
    }

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            setImage(files[0]);
        }
    };

    return (
        <div>
            <div>
                <Input
                    id="image"
                    name="image"
                    type="file"
                    onChange={handleImageChange}
                />
                <Button onClick={onSaveNewImage} className="btn btn-primary mt-2">Save New Image</Button>
            </div>
            <div className="grid gap-4 mt-2">
                {product.images?.map((image) => (
                    <Card key={image._id}>
                        <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                                {slug && <Image
                                    src={formatImageURL(image, slug)}
                                    alt={image.alt}
                                    width={100}
                                    height={100}
                                    className="rounded-md object-cover"
                                />}
                                <div className="flex-1 grid gap-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor={`rank-${image._id}`}>Rank</Label>
                                        <Input
                                            id={`rank-${image._id}`}
                                            type="number"
                                            value={image.rank}
                                            onChange={(e) => handleRankChange(image._id, parseInt(e.target.value))}
                                            className="w-20"
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor={`thumbnail-${image._id}`}>Thumbnail</Label>
                                        <Switch
                                            id={`thumbnail-${image._id}`}
                                            checked={image.isThumbnail}
                                            disabled={image.isThumbnail}
                                            onCheckedChange={() => handleThumbnailChange(image._id)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}