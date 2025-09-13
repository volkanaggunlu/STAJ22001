"use client"

import TestimonialCard from "@/components/molecules/TestemonialCard"
import Strip from "@/components/atoms/Strip"
import { cn } from "@/lib/shared/utils"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const testimonials: any [] = [] // Daha önce oluşturulmuş örnek veriler silindi. Boş dizi oluşturuldu.

export default function ResponsiveTestimonials({ className }: { className?: string }) {
  return (
    <Strip className={cn(" px-0", className)}>
      <div className="w-full max-w-7xl mx-auto overflow-hidden">
         <Carousel className="w-full relative px-4 sm:px-8">
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem 
                key={index} 
                className="pl-4 basis-[85%] sm:basis-[48%] md:basis-[45%] lg:basis-[32%] flex justify-center"
              >
                <TestimonialCard
                  name={testimonial.name}
                  title={testimonial.title}
                  description={testimonial.description}
                  imageURL={testimonial.imageURL}
                  avatarImageURL={testimonial.avatarImageURL}
                  className="h-full w-full"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </Strip>
  )
}
