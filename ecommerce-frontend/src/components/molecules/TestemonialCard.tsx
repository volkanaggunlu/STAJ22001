import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/shared/utils"

interface TestimonialCardProps {
    name: string
    title: string
    description: string
    imageURL: string
    avatarImageURL: string
    className?: string
}

export default function TestimonialCard({
    name,
    title,
    description,
    imageURL,
    avatarImageURL,
    className,
}: TestimonialCardProps) {
    return (
        <Card className={cn("overflow-hidden flex flex-col h-full shadow-sm w-48", className)}>
            <div className="relative h-44 w-full">
                <Image
                    src={imageURL || "/placeholder.svg"}
                    alt={`${name}'s testimonial`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>

            <CardContent className="flex-grow pt-4 pb-2">
                <div className="flex items-center gap-2 mb-2">
                    <Avatar className="h-7 w-7 border border-primary-100">
                        <AvatarImage src={avatarImageURL || "/placeholder.svg"} alt={name} />
                        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-semibold text-sm text-primary-900">{name}</h3>
                    </div>
                </div>
                <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className="w-3 h-3 text-yellow-500 fill-current" viewBox="0 0 24 24">
                            <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
                        </svg>
                    ))}
                </div>

                <h4 className="text-base font-medium text-primary-800 my-1">{title}</h4>
                <p className="text-gray-600 text-xs">{description}</p>
            </CardContent>
        </Card>
    )
}
