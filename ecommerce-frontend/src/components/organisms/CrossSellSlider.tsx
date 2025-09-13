import { useEffect, useState } from "react";
import { cn } from "@/lib/shared/utils";
import CrossSellProductCard from "../molecules/CrossSellProductCard";
import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from "@/components/ui/carousel"

export default function CrossSellSlider({ slugs, className }: { slugs: string[], className?: string }) {
    const [api, setApi] = useState<CarouselApi>()
    const [current, setCurrent] = useState(0)
    const [count, setCount] = useState(0)
    const [timeRemaining, setTimeRemaining] = useState(300) // 5 minutes in seconds

    useEffect(() => {
        if (!api) {
            return
        }

        setCount(api.scrollSnapList().length)
        setCurrent(api.selectedScrollSnap() + 1)

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1)
        })
    }, [api])

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeRemaining(prev => prev - 1)
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    if (timeRemaining <= 0) {
        return null
    }

    const minutes = Math.floor(timeRemaining / 60)
    const seconds = timeRemaining % 60


    return (
        <Carousel
            setApi={setApi}
            className={cn('p-4 lg:p-6 mb-2 bg-gray-200 rounded-md max-w-[1200px] mx-auto', className)}
            orientation='horizontal'
            opts={{
                loop: true,
            }} >
            <div className="lg:flex lg:justify-between lg:items-center mb-4">
                <h4 className="text-lg lg:text-xl font-semibold text-center lg:text-left">
                    ÖZEL FIRSAT!
                </h4>
                <h4 className="text-center lg:text-right text-red-600 font-bold">
                    {`${minutes}:${seconds.toString().padStart(2, '0')}`}
                </h4>
            </div>
            <CarouselContent className="-ml-2 lg:-ml-4">
                {slugs.map((slug, index) => (
                    <CarouselItem key={index} className="pl-2 lg:pl-4 basis-[200px] sm:basis-[300px] md:basis-[300px] lg:basis-[280px]">
                        <CrossSellProductCard slug={slug} className="w-full" />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <div className="flex items-center justify-center mt-4">
                <div className="flex items-center gap-2">
                    {Array.from({ length: count }).map((_, index) => (
                        <div 
                            key={index} 
                            className={cn(
                                "w-2 h-2 rounded-full transition-colors",
                                current === index + 1 ? 'bg-blue-500' : 'bg-gray-300'
                            )} 
                        />
                    ))}
                </div>
            </div>
            <CarouselPrevious className="hidden lg:flex" />
            <CarouselNext className="hidden lg:flex" />
        </Carousel>
    )
}