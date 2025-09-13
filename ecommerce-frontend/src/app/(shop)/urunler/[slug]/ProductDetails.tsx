import ReactMarkdown from "react-markdown";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Product } from "@/lib/types/Product";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/client-constants";

export default function ProductDetails({ product }: { product: Product }) {
    return (
        <Accordion defaultValue="" type="single" collapsible className="w-full">
            <AccordionItem value="description">
                <AccordionTrigger>Açıklama</AccordionTrigger>
                <AccordionContent>
                    <ReactMarkdown className="whitespace-pre-line"
                    >{product.description}</ReactMarkdown>
                </AccordionContent>
            </AccordionItem>
            {/* <AccordionItem value="features">
                            <AccordionTrigger>Features</AccordionTrigger>
                            <AccordionContent>
                                <ul className="list-disc list-inside space-y-1">
                                    <li>100% cotton fabric</li>
                                    <li>Adjustable waist tie</li>
                                    <li>Side pockets</li>
                                    <li>Machine washable</li>
                                </ul>
                            </AccordionContent>
                        </AccordionItem> */}
            <AccordionItem value="shipping">
                <AccordionTrigger>Kargo Bilgileri</AccordionTrigger>
                <AccordionContent>
                    <p>🚚 Ürününüz Bursa'dan çıkıp kargo ile sizlere teslim edilir.</p>
                    <p className="mt-2">⏰ Saat 13.00'a kadar verilen siparişler aynı günde kargoya teslim edilir.</p>
                    <p className="mt-2">💸 {FREE_SHIPPING_THRESHOLD} TL üzeri alışverişlerde kargo için ek bir ücret alınmaz, KARGO ÜCRETSİZDİR.</p>
                    <p className="mt-2">📦 Birçok yere kargo tek günde varır!</p>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}