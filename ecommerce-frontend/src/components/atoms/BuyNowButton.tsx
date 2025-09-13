'use client';
import { buyNow } from "@/ecommerce/cart";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/shared/utils";
import { Product } from "@/lib/types/Product";

interface BuyNowButtonProps {
    product: Product;
    className?: string;
}

// buyNow function is empty for now. We will implement it later.
const BuyNowButton: React.FC<BuyNowButtonProps> = ({ product, className }) => {
    const onClick = async () => {
        if (product._id) {
            await buyNow(product._id);
        }
    }

    return (
        <Button onClick={onClick} className={cn("w-full", className)}>
            HEMEN AL
        </Button>
    );
}

export default BuyNowButton;