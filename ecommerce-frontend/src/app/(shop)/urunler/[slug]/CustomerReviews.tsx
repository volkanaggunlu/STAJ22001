import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatReviewImageURL } from "@/lib/shared/utils";
import { Product } from "@/lib/types/Product";
import { PagedReviews, ReviewStats } from "@/lib/types/Review";
import { Star } from "lucide-react";
import Image from "next/image";
import { ReviewForm } from "./ReviewForm";
import { useEffect, useState } from "react";
import { getReviewsBySlug } from "@/ecommerce/products";
import { CustomerPagination } from "./CustomerPagination";
import Loading from "@/components/atoms/Loading";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { slugToTrendyolUrl } from "@/pazaryerleri/trendyolUrls";
import { StarDisplayer } from "@/components/atoms/StarDisplayer";

export default function CustomerReviews({ slug, reviewStats }: { slug: string, reviewStats: ReviewStats }) {
    const [pagedReviews, setPagedReviews] = useState<PagedReviews>({ reviews: [], meta: { page: 1, totalPages: 1, } })
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchReviews = async () => {
            const _reviews = await getReviewsBySlug(slug, pagedReviews.meta.page)
            if (_reviews) {
                setPagedReviews(_reviews)
            } else {
                setError('Değerlendirmeler alınamadı.')
            }
        }

        fetchReviews()
    }, [slug, pagedReviews.meta.page])

    const onPageChange = async (page: number) => {
        setLoading(true)
        const _reviews = await getReviewsBySlug(slug, page)

        if (_reviews) {
            setPagedReviews(_reviews)
        } else {
            setError('Değerlendirmeler alınamadı.')
        }

        setLoading(false)
    }

    if (error) {
        return (<p>{error}</p>)
    }

    if (loading) {
        return <Loading />
    }

    return (
        <div className="mt-16 p-4" id="reviews">
            <Tabs defaultValue="reviews">
                <TabsList>
                    <TabsTrigger value="reviews">Müşteri Değerlendirmeleri</TabsTrigger>
                    {/* <TabsTrigger value="faq">SSS</TabsTrigger> */}
                </TabsList>
                <TabsContent value="reviews" className="space-y-6 pt-2">
                    <div className="flex flex-col justify-between gap-4">
                        <h2 className="text-2xl font-bold text-left">Müşteri Değerlendirmeleri</h2>
                        <div className="flex flex-col items-start">
                            <StarDisplayer rating={reviewStats.averageRating}/>
                            <span className="text-muted-foreground">{reviewStats.totalReviews} değerlendirmeye göre</span>
                        </div>
                        {slug && <ReviewForm productSlug={slug} />}
                        <div className="space-y-2">
                            <div key={"5"} className="flex items-center gap-2">
                                <div className="flex flex-row">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
                                    ))}
                                </div>
                                <span className="text-sm font-medium w-6">5</span>
                                <Progress value={reviewStats.totalReviews > 0 ? (reviewStats.ratingCounts["5"] / reviewStats.totalReviews) * 100 : 0} className="bg-white border-2" />
                                <span className="text-sm text-muted-foreground w-10">{Math.round(reviewStats.ratingCounts["5"] * 100 / reviewStats.totalReviews) || 0}%</span>
                                <span className="text-sm text-muted-foreground w-10">({reviewStats.ratingCounts["5"] || 0})</span>
                            </div>
                            <div key={"4"} className="flex items-center gap-2">
                                <div className="flex flex-row">
                                    {[...Array(4)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
                                    ))}
                                    <Star key={1} className="w-4 h-4 fill-muted stroke-muted" />
                                </div>
                                <span className="text-sm font-medium w-6">4</span>
                                <Progress value={reviewStats.totalReviews > 0 ? (reviewStats.ratingCounts["4"] / reviewStats.totalReviews) * 100 : 0} className="bg-white border-2" />
                                <span className="text-sm text-muted-foreground w-10">{Math.round(reviewStats.ratingCounts["4"] * 100 / reviewStats.totalReviews) || 0}%</span>
                                <span className="text-sm text-muted-foreground w-10">({reviewStats.ratingCounts["4"] || 0})</span>
                            </div>
                            <div key={"3"} className="flex items-center gap-2">
                                <div className="flex flex-row">
                                    {[...Array(3)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
                                    ))}
                                    {[...Array(2)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-muted stroke-muted" />
                                    ))}
                                </div>
                                <span className="text-sm font-medium w-6">3</span>
                                <Progress value={reviewStats.totalReviews > 0 ? (reviewStats.ratingCounts["3"] / reviewStats.totalReviews) * 100 : 0} className="bg-white border-2" />
                                <span className="text-sm text-muted-foreground w-10">{Math.round(reviewStats.ratingCounts["3"] * 100 / reviewStats.totalReviews) || 0}%</span>
                                <span className="text-sm text-muted-foreground w-10">({reviewStats.ratingCounts["3"] || 0})</span>
                            </div>
                            <div key={"2"} className="flex items-center gap-2">
                                <div className="flex flex-row">
                                    {[...Array(2)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
                                    ))}
                                    {[...Array(3)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-muted stroke-muted" />
                                    ))}
                                </div>
                                <span className="text-sm font-medium w-6">2</span>
                                <Progress value={reviewStats.totalReviews > 0 ? (reviewStats.ratingCounts["2"] / reviewStats.totalReviews) * 100 : 0} className="bg-white border-2" />
                                <span className="text-sm text-muted-foreground w-10">{Math.round(reviewStats.ratingCounts["2"] * 100 / reviewStats.totalReviews) || 0}%</span>
                                <span className="text-sm text-muted-foreground w-10">({reviewStats.ratingCounts["2"] || 0})</span>
                            </div>
                            <div key={"1"} className="flex items-center gap-2">
                                <div className="flex flex-row">
                                    <Star key={1} className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
                                    {[...Array(4)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-muted stroke-muted" />
                                    ))}
                                </div>
                                <span className="text-sm font-medium w-6">1</span>
                                <Progress value={reviewStats.totalReviews > 0 ? (reviewStats.ratingCounts["1"] / reviewStats.totalReviews) * 100 : 0} className="bg-white border-2" />
                                <span className="text-sm text-muted-foreground w-10">{Math.round(reviewStats.ratingCounts["1"] * 100 / reviewStats.totalReviews) || 0}%</span>
                                <span className="text-sm text-muted-foreground w-10">({reviewStats.ratingCounts["1"] || 0})</span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {pagedReviews.reviews.map((review, index) => (
                            <div key={index} className="border-b pb-4">
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-row gap-4">
                                        <Avatar className="w-10 h-10">
                                            <AvatarFallback>{review.name[0].toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-2">
                                                    <div className="flex">
                                                        {[...Array(5)].map((_, j) => (
                                                            <Star
                                                                key={j}
                                                                className={`w-4 h-4 ${j < Number(review.rating) ? "fill-yellow-400 stroke-yellow-400" : "fill-muted stroke-muted"
                                                                    }`}
                                                            />
                                                        ))}
                                                    </div>
                                                    <span className="text-sm text-muted-foreground">
                                                        {new Intl.DateTimeFormat('tr-TR', {
                                                            timeZone: 'Europe/Istanbul',
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric',
                                                        }).format(new Date(review.displayTime))}
                                                    </span>
                                                </div>
                                            </div>
                                            {
                                                review.nameDisplayType === 'full' ? <p className="text-sm font-medium">{review.name}</p> :
                                                    review.nameDisplayType === 'first' ? <p className="text-sm font-medium">{review.name.split(' ')[0]}</p> :
                                                        review.nameDisplayType === 'initials' ? <p className="text-sm font-medium">{review.name.split(' ').map((n) => n[0]).join('. ')}.</p> :
                                                            <p className="text-sm font-medium">Anonim</p>
                                            }
                                        </div>
                                    </div>
                                    {
                                        review.source === 'native' ?
                                            <span className="font-semibold">{review.title}</span>
                                            : review.source === 'trendyol' && (
                                                <Link href={slugToTrendyolUrl(slug)} passHref>
                                                    <Badge className="font-semibold">{review.source.charAt(0).toUpperCase() + review.source.slice(1)}'dan Aktarılmış Değerlendirme</Badge>
                                                </Link>
                                            )
                                    }
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {review.review}
                                </p>
                                {
                                    review.media && slug && <Image
                                        src={formatReviewImageURL(review.media, slug)}
                                        alt={review.title}
                                        width={200}
                                        height={200}
                                        quality={100}
                                        className="mt-4 rounded-lg"
                                    />
                                }
                            </div>
                        ))}
                        {pagedReviews.meta.totalPages ? <CustomerPagination totalPages={pagedReviews.meta.totalPages} currentPage={pagedReviews.meta.page} onPageChange={onPageChange} /> : null}
                    </div>
                </TabsContent>
                {/* <TabsContent value="faq" className="space-y-4">
                    <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
                    <Accordion type="single" collapsible>
                        <AccordionItem value="faq-1">
                            <AccordionTrigger>Is this dress true to size?</AccordionTrigger>
                            <AccordionContent>
                                Yes, this dress is true to size. We recommend ordering your usual size for the best fit.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="faq-2">
                            <AccordionTrigger>How do I care for this dress?</AccordionTrigger>
                            <AccordionContent>
                                This dress is machine washable. We recommend washing it in cold water and hanging it to dry for best results.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="faq-3">
                            <AccordionTrigger>Can I wear this dress to a formal event?</AccordionTrigger>
                            <AccordionContent>
                                While this dress is versatile, it's best suited for casual to semi-formal occasions. For formal events, we recommend checking our evening wear collection.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </TabsContent> */}
            </Tabs>
        </div>
    )
}