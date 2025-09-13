import { CartProduct } from "@/lib/types/Cart";
import CartProductDisplayerCard from "../molecules/CartProductDiplayerCard";


export default function CartProductDisplayerShowcase({ onAdd, products }: { onAdd: () => void, products: CartProduct[] }) {
    const hediyePaketiAlreadyInCart = products.some(product => product.product.slug === 'hediye-paketi');
    
    return (
        <div className="mt-6">
            <h3 className="text-lg px-4 font-semibold">Ekstralar</h3>
            <div className="grid grid-cols-1 gap-4 max-w-96">
                <CartProductDisplayerCard slug='kedi-otu' onAdd={onAdd} />
                <CartProductDisplayerCard slug='hediye-paketi' onAdd={onAdd} enabled={!hediyePaketiAlreadyInCart} />
            </div>
        </div>
    )
}