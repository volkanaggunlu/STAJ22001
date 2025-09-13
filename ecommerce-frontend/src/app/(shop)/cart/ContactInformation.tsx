import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormProps } from "./definitions";
import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { HelpCircle } from "lucide-react";
import CrossSellSlider from "@/components/organisms/CrossSellSlider";
import { useCart } from "@/hooks/use-cart";
import { getProductsByCategory } from "@/ecommerce/products";
import { useAdsetDetection } from "@/hooks/use-adset-detection";

export default function ContactInformationForm({ state, action, products }: FormProps) {
    const [isGift, setIsGift] = useState(state.giftee ? true : false)
    const [crosssellSlugs, setCrosssellSlugs] = useState<string[]>([]);

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        action(formData);
    };

    useEffect(() => {
        async function fetchCrosssellProducts() {
            const crosssellProducts = await getProductsByCategory("crosssell");
            const filteredSlugs = crosssellProducts.map(product => product.slug).filter((slug) => {
                if (!products) return false;
                return !products.some(product => 'crosssell-' + product.product.slug === slug);
            });

            // Shuffle array and take first 5 items
            const randomSlugs = filteredSlugs
                .sort(() => Math.random() - 0.5)
                .slice(0, 3)
                .filter((slug): slug is string => typeof slug === "string");

            setCrosssellSlugs(randomSlugs);
        }

        fetchCrosssellProducts();
    }, []);

    const { isAbTestUser, isLoading } = useAdsetDetection();

    return (
        <>
            {!isAbTestUser && !isLoading && !state.coupon && products && products?.length > 0 && !products.some(product => product.product.categories?.some(category => category.category === "crosssell")) && <CrossSellSlider slugs={crosssellSlugs} />}
            <form onSubmit={onSubmit}>
                <div className="space-y-4">
                    <div>
                        <Label htmlFor="email">E-Posta*</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            defaultValue={state.email}
                        />
                        {state.errors?.email && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.email}</p>
                        )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="name">İsminiz*</Label>
                            <Input
                                id="name"
                                name="name"
                                defaultValue={state.name}
                            />
                            {state.errors?.name && (
                                <p className="text-red-500 text-sm mt-1">{state.errors.name}</p>
                            )}
                        </div>
                        <div>
                            <Label htmlFor="surname">Soyad*</Label>
                            <Input
                                id="surname"
                                name="surname"
                                defaultValue={state.surname}
                            />
                            {state.errors?.name && (
                                <p className="text-red-500 text-sm mt-1">{state.errors.name}</p>
                            )}
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="phone">Telefon Numarası*</Label>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            defaultValue={state.phone}
                        />
                        {state.errors?.phone && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.phone}</p>
                        )}
                    </div>
                    <div>
                        <Label htmlFor="customerNote">Bize Not</Label>
                        <Input
                            id="customerNote"
                            name="customerNote"
                            defaultValue={state.customerNote}
                        />
                        {state.errors?.customerNote && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.customerNote}</p>
                        )}
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="isGift"
                            name="isGift"
                            checked={isGift}
                            onCheckedChange={(checked) => {
                                setIsGift(checked as boolean)
                                state.giftee = "";
                            }}
                        />
                        <Label htmlFor="isGift" className="cursor-pointer">
                            Bu bir hediye
                        </Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
                                    <HelpCircle className="h-4 w-4 text-muted-foreground" />
                                    <span className="sr-only">Hediye bilgisi</span>
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-64 p-4">
                                <p className="text-sm">
                                    Eğer bunu tiklerseniz KARGO PAKETİNİN üzerine HEDİYE VERİLECEK KİŞİNİN ismini yazacağız.
                                </p>
                            </PopoverContent>
                        </Popover>
                    </div>

                    {isGift && (
                        <div className="">
                            <Label htmlFor="giftee">Hediye Verilecek Kişi İsmi</Label>
                            <Input id="giftee" name="giftee" defaultValue={state.giftee || ""} />
                            {state.errors?.giftee && (
                                <p className="text-red-500 text-sm mt-1">{state.errors.giftee}</p>
                            )}
                        </div>
                    )}
                </div>

                {(!products || !(products.length > 0)) && <p className="text-red-500 text-sm mt-1">Sepetiniz boşken ödemeye ilerleyemezsiniz.</p>}
                <div className="flex justify-between gap-8">
                    <Button type="button" className="mt-4" disabled>Önceki</Button>
                    <Button type="submit" className="mt-4 flex-grow" disabled={!products || !(products.length > 0)}>Devam</Button>
                </div>
            </form>
        </>

    )
}