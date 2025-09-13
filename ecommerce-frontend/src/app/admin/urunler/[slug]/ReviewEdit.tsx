"use client";
import { ChangeEvent, useState } from "react";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { Product } from "@/lib/types/Product";
import { PagedReviews, Review } from "@/lib/types/Review";
import { fetchData, sendData } from "@/lib/service";
import { formatReviewImageURL } from "@/lib/shared/utils";
import SearchInput from "@/components/atoms/SearchInput";
import Pagination from "./Pagination";
import { Switch } from "@/components/ui/switch";

export default function ReviewEdit({ product, reviews, setReviews }: { product: Product, reviews: PagedReviews, setReviews: React.Dispatch<React.SetStateAction<PagedReviews>> }) {
    const { slug } = product;

    // const [review, setReview] = useState<Review | null>(null);
    // const [reviewImage, setReviewImage] = useState<File | null>(null);
    const [search, setSearch] = useState<string>("");

    // const handleReviewImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    //     const files = e.target.files;
    //     if (files) {
    //         setReviewImage(files[0]);
    //     }
    // };

    // const handleReviewSave = async (reviewId: string) => {
    //     try {
    //         const newReview = await sendData('products/' + slug + '/review/' + reviewId, { ...review });
    //         if (newReview) {
    //             setProduct(prevProduct => {
    //                 if (!prevProduct) return null
    //                 return {
    //                     ...prevProduct,
    //                     reviews: prevProduct.reviews?.map(r => r._id === reviewId ? review : r)
    //                 }
    //             })
    //         }
    //         alert('Review saved successfully')
    //     } catch (err) {
    //         console.error(err)
    //         alert('Failed to save review')
    //     }
    // }

    // const onSaveReviewImage = async (reviewId: string) => {
    //     if (!reviewImage) return;
    //     const formData = new FormData();
    //     formData.append('image', reviewImage);
    //     try {
    //         const newImage = await sendData('products/images/' + slug + '/review/' + reviewId, formData, 'multipart/form-data');
    //         if (newImage) {
    //             setProduct(prevProduct => {
    //                 if (!prevProduct) return null
    //                 return {
    //                     ...prevProduct,
    //                     reviews: prevProduct.reviews?.map(review => {
    //                         if (review._id === reviewId) {
    //                             return {
    //                                 ...review,
    //                                 media: newImage
    //                             }
    //                         } else {
    //                             return review
    //                         }
    //                     })
    //                 }
    //             })
    //         }
    //         alert('Review Image uploaded successfully')
    //     } catch (err) {
    //         console.error(err)
    //         alert('Failed to upload review image')
    //     }
    // }

    function ReviewEditCard({ review }: { review: Review }) {
        return (
            <Card>
                <CardContent className="p-4">
                    <span className="font-bold">Review {review._id}</span>
                    <div className="mt-4 flex flex-col space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" value={review.name} disabled />
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" value={review.title} disabled />
                        <Label htmlFor="review">Review</Label>
                        <Textarea value={review.review} disabled />
                        {/* <Button onClick={() => handleReviewSave(review._id)} className="btn btn-primary mt-2">Save Review Details</Button> */}
                        <div className="flex flex-row items-center justify-between space-x-2">
                            <>
                                <Label htmlFor="delete">Delete</Label>
                                <Button
                                    variant="destructive"
                                    onClick={async () => {
                                        if (window.confirm('Are you sure you want to delete this review?')) {
                                            await fetchData('review/softDelete/' + review._id);

                                            setReviews(prev => ({
                                                ...prev,
                                                reviews: prev.reviews?.filter(r => r._id !== review._id)
                                            }));
                                        }
                                    }}
                                >
                                    Delete
                                </Button>
                            </>

                            <>
                                <Label htmlFor="show">Show</Label>
                                <Switch id="show" checked={review.show} onCheckedChange={async () => {
                                    setReviews(prev => ({
                                        ...prev,
                                        reviews: prev.reviews?.map(r => r._id === review._id ? { ...r, show: !r.show } : r)
                                    }))

                                    await sendData('review/update/' + review._id, { ...review, show: !review.show });
                                }} />
                            </>
                        </div>
                        {review.media && slug && <>
                            <Label htmlFor="review">Image</Label>
                            <Image
                                src={formatReviewImageURL(review.media, slug)}
                                alt={"review image"}
                                width={100}
                                height={100}
                                className="rounded-md object-cover"
                            />
                        </>}
                        {/* <Input
                                    id="image"
                                    name="image"
                                    type="file"
                                    onChange={handleReviewImageChange}
                                />
                                <Button onClick={() => onSaveReviewImage(review._id)} className="btn btn-primary mt-2">Save and Replace Image</Button> */}
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-4">
            {/* <SearchInput value={search} onChange={e => setSearch(e)} /> */}
            {
                reviews.reviews?.map((review) => (
                    <ReviewEditCard key={review._id} review={review} />
                ))
            }
            {slug && <Pagination currentPage={reviews?.meta?.page} totalPages={reviews?.meta?.totalPages} setReviews={setReviews} slug={slug} />}
        </div>
    )
}