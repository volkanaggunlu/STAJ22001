'use client'

import { cn, formatImageURL } from "@/lib/shared/utils"
import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { useSwipeable } from "react-swipeable"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ImageDisplayer({ images = [], slug = "" }: { images: any[], slug: string }) {
  const [mainImageIndex, setMainImageIndex] = useState(0)
  const thumbnailContainerRef = useRef<HTMLDivElement>(null)

  const handlers = useSwipeable({
    onSwipedLeft: () => changeMainImage(1),
    onSwipedRight: () => changeMainImage(-1),
    trackMouse: true
  })

  const changeMainImage = (direction: number) => {
    setMainImageIndex((prevIndex) => {
      const newIndex = (prevIndex + direction + images.length) % images.length
      return newIndex
    })
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div
        className="relative aspect-square overflow-hidden rounded-lg bg-gray-100"
        {...handlers}
      >
        <Image
          src={formatImageURL(images[mainImageIndex], slug)}
          alt={`Product Image ${mainImageIndex + 1}`}
          className="h-full w-full object-cover object-center"
          width={1600}
          height={1600}
        />
      </div>

      {/* Scrollable Thumbnails */}
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="icon"
          className="flex-shrink-0 rounded-full bg-white text-gray-800"
          onClick={() => changeMainImage(-1)}
          aria-label="Previous thumbnail"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div
          ref={thumbnailContainerRef}
          className="flex-grow overflow-x-auto scrollbar-hide"
        >
          <div className="flex space-x-2 px-2">
            {images.map((img: any, index: number) => (
              <div
                key={index}
                className={cn(
                  "flex-shrink-0 w-16 h-16 overflow-hidden rounded-lg bg-gray-100 cursor-pointer transition-all duration-300 ease-in-out",
                  index === mainImageIndex ? "border-2 border-primary" : "border-2 border-transparent"
                )}
                onClick={() => {
                  setMainImageIndex(index)
                }}
              >
                <Image
                  src={formatImageURL(img, slug)}
                  alt={`Product Image ${index + 1}`}
                  className="h-full w-full object-cover object-center"
                  width={400}
                  height={400}
                />
              </div>
            ))}
          </div>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="flex-shrink-0 rounded-full bg-white text-gray-800"
          onClick={() => changeMainImage(1)}
          aria-label="Next thumbnail"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}