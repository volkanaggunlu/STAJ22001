import { useRef, useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { CreditCard, Banknote } from 'lucide-react'
import { FormProps } from './definitions'
import { event } from "@/lib/fpixel"
import { NODE_ENV } from '@/lib/server-constants'
import CrossSellProductCard from '@/components/molecules/CrossSellProductCard'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import CrossSellSlider from '@/components/organisms/CrossSellSlider'

export default function PaymentDetails({ state, action, onPrevious }: FormProps) {
    const [hasClicked, setHasClicked] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setHasClicked(t => true);
        const products = state.products;

        if (!products) return;
        const content_ids = products.map(product => product.product._id);
        // also add each product within bundle products' chosen products
        products.forEach(product => {
            if (product.product.bundle && product.product.bundle.amount >= 2) {
                product.bundledProducts.forEach((bundleProduct: any) => {
                    content_ids.push(bundleProduct._id);
                });
            }
        });

        if (NODE_ENV === 'production') {
            // this runs again and again everytime products or the totalprice changes, which I hate. but eslint wants me to add them as dependencies.
            event('InitiateCheckout', {
                content_ids: content_ids,
                contents: products.map(product => ({
                    id: product.product._id,
                    quantity: product.quantity,
                    bundledProducts: product.bundledProducts,
                })),
                currency: 'TRY',
                num_items: products.reduce((acc, product) => acc + product.quantity, 0),
                value: state.discountedTotal,
            });
        }

        const formData = new FormData(e.currentTarget);
        action(formData);



        // setTimeout(() => {
        //     setHasClicked(t => false);
        // }, 5000);
    };

    const onPrev = () => {
        if (formRef.current) {
            const formData = new FormData(formRef.current);
            if (onPrevious) {
                onPrevious(formData);
            }
        }
    };

    return (
        <form id="form" onSubmit={onSubmit} ref={formRef}>
            <Card className="w-full max-w-md mx-auto">
                <CardContent>
                    <RadioGroup
                        name="paymentMethod"
                        className="grid grid-cols-2 gap-4"
                        defaultValue={state.paymentMethod ? state.paymentMethod : "card"}
                    >
                        <div>
                            <RadioGroupItem value="card" id="card" className="peer sr-only" />
                            <Label
                                htmlFor="card"
                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                                <CreditCard className="mb-3 h-6 w-6" />
                                <span className="font-semibold">Kart</span>
                                <span className="text-xs text-center mt-1">Kredi/Banka</span>
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="eft" id="eft" className="peer sr-only" />
                            <Label
                                htmlFor="eft"
                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                                <Banknote className="mb-3 h-6 w-6" />
                                <span className="font-semibold">EFT</span>
                                <span className="text-xs text-center mt-1">Havale</span>
                            </Label>
                        </div>
                    </RadioGroup>
                    {(state.errors?.paymentMethod) && (
                        <p className="text-red-500 text-sm mt-1">{state.errors.paymentMethod}</p>
                    )}

                    {(state.message) && (
                        <p className="text-red-500 text-sm mt-1">{state.message}</p>
                    )}
                </CardContent>
                <CardFooter className="gap-4">
                    <Button type="button" onClick={onPrev}>Önceki</Button>
                    <Button type="submit" className="flex-grow" disabled={hasClicked}>
                        Devam
                    </Button>
                </CardFooter>
            </Card>
        </form>
    )
}