import Image from "next/image";

import Strip from "@/components/atoms/Strip";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { cn } from "@/lib/shared/utils";

interface ExplanationCardProps {
    title: string
    description: string
    imageURL: string
    alt?: string
}

function ExplanationCard({ title, description, imageURL, alt = "Explanation image" }: ExplanationCardProps) {

    return (
        <Card className="max-w-80">
            <CardHeader className="relative aspect-square overflow-hidden">
                <Image
                    src={imageURL}
                    alt={alt}
                    layout="fill"
                    objectFit="cover"
                    objectPosition="center"
                    className="transition-transform rounded-t-lg duration-300 hover:scale-105"
                />
            </CardHeader>

            <CardContent>
                <h3 className="text-menu-text font-semibold mt-6 mb-2" >{title}</h3>
                <p className="text-paragraph-text" >{description}</p>
            </CardContent>
        </Card>
    )
}


export default function ExplanationStrip({ className }: { className?: string }) {
    return (
        <div className="" >
            
        </div>
    )
}
