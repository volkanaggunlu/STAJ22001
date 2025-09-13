'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/shared/utils";
import { addToCart, getCart } from "@/ecommerce/cart";
import { CheckIcon, Loader2Icon, ShoppingCartIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Product, Variant } from "@/lib/types/Product";
import { event } from "@/lib/fpixel";
import { sendGTMEvent } from "@next/third-parties/google";
import { NODE_ENV } from "@/lib/server-constants";
import { useRouter } from "next/navigation";
import { client_getAccuratePrice } from "@/lib/client/discountUtils";
import { useDiscount } from "@/hooks/use-discount";
import { NEXT_BASE_URL } from "@/lib/client-constants";
import { client_calculateCartProductsTotal, client_calculateFinalCartProductsTotal } from "@/lib/client/clientUtils";
import { useCart } from "@/hooks/use-cart";

interface AddToCartButtonProps {
  product: Product;
  className?: string;
  variant?: Variant;
  bundledProducts?: Product[];
  navigateToCart?: boolean;
  onClick?: () => void;
  enabled?: boolean;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ product, className, variant, bundledProducts, navigateToCart = true, onClick = () => null, enabled = true }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const { discountInfo } = useDiscount();
  const hasDiscount = discountInfo?.hasDiscount;

  const _cart = useCart().cart;
  const setCart = useCart().setCart;

  let _id: string
  if (!product || !product._id) {
    console.log("Product is not defined or does not have an _id property at AddToCartButton.")
  } else {
    _id = variant?.product?._id || product._id;
  }

  const onClickButton = async () => {
    setLoading(true);
    setSuccess(false);
    try {
      if (bundledProducts) {
        setCart(await addToCart(_id, 1, bundledProducts));
      } else {
        setCart(await addToCart(_id));
      }

      // only track in production
      const cart = await getCart();
      if (NODE_ENV === "production") {
        event("AddToCart", {
          content_ids: [_id],
          content_type: "product",
          value: client_getAccuratePrice(hasDiscount ?? false, product),
          currency: "TRY",
          content_name: product.name,
          content_category: product.categories?.map(cat => {
            if (typeof cat.category === 'string') {
              return cat.category;
            } else {
              return cat.category.name || cat.category.slug;
            }
          }).join(", "),
        });

        sendGTMEvent({
          event: 'add_to_cart',
          ecommerce: {
            currency: 'TRY',
            value: client_getAccuratePrice(hasDiscount ?? false, product),
            items: [{
              item_id: product._id,
              item_name: product.name,
              price: client_getAccuratePrice(hasDiscount ?? false, product),
            }],
          }
        })

        if (window.klaviyo) {
          // HAS DISCOUNT (useDiscount().hasDiscount) FALLS BACK TO TRUE HERE - might cause discrepencies in the future with data in klaviyo!!
          window.klaviyo.track("Added to Cart", {
            "$value": client_calculateFinalCartProductsTotal(hasDiscount ?? true, cart.products),
            "AddedItemProductName": product.name,
            "AddedItemProductID": product._id,
            "AddedItemSKU": product.slug,
            "AddedItemCategories": product.categories?.map(cat => {
              if (typeof cat.category === 'string') {
                return cat.category;
              } else {
                return cat.category.slug;
              }
            }),
            "AddedItemURL": `${NEXT_BASE_URL}/urunler/${product.slug}`,
            "AddedItemImageURL": `https://www.selfyarns.com/api/product-images/${product.slug}/${product.images?.find(image => image.isThumbnail)?.filename}`,
            "AddedItemPrice": product.discountedPrice ?? product.price,
            "AddedItemQuantity": 1,
            "ItemNames": cart.products.map(product => product.product.name),
            "CheckoutURL": `${NEXT_BASE_URL}/cart`,
            "Items": cart.products.map(product => ({
              "ImageURL": `https://www.selfyarns.com/api/product-images/${product.product.slug}/${product.product.images?.find(image => image.isThumbnail)?.filename ?? product.product.images?.[0]?.filename}`,
              "ProductID": product.product._id,
              "ProductName": product.product.name,
              "Quantity": 1,
              "ItemPrice": product.product.discountedPrice ?? product.product.price,
              "ProductURL": `${NEXT_BASE_URL}/urunler/${product.product.slug}`,
              "ProductCategories": product.product.categories?.map(cat => {
                if (typeof cat.category === 'string') {
                  return cat.category;
                } else {
                  return cat.category.slug;
                }
              }),
            }))
          });
        }
      }

      onClick();
      // push after the tags fire
      if (navigateToCart) {
        router.push('/cart', { scroll: false });
      }

      setSuccess(true);
      toast({
        title: "Ürün sepete eklendi",
        description: "Ürün başarıyla sepetinize eklendi.",
        duration: 2100,
      });

    } catch (error) {
      toast({
        title: "Hata",
        description: "Ürün sepete eklenirken bir hata oluştu. Lütfen tekrar deneyin.",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(false), 1000); // Reset success state after 2 seconds
    }
  };

  const mustPickMore = ((bundledProducts !== undefined && bundledProducts !== null) && product.bundle?.amount !== bundledProducts?.length)
  // ilerdekini kaldırdım. alt satıra eklendiğinde bir sette stok yoksa bundleların da kapanmasına neden olur -> || (product.bundle && product.bundle.products && product.bundle.products.length > 1 && !product.bundle?.products.every(product => product.stock !== 0))
  const notInStock = product.stock === 0 || product.fakeStock === 0 || (product.variants && product.variants.length > 1 && !product.variants.every(variant => variant?.product?.stock !== 0))
  // if product.stock is not -1, show the lower of the two between product.fakeStock and product.stock. if product.stock is -1, show product.fakeStock. If the chosen one is not below 5, set this to -1
  let displayLowStock

  if (product.stock === -1 && product.fakeStock && product.fakeStock < 4) {
    displayLowStock = product.fakeStock
  } else if (product.stock !== -1 && product.fakeStock && product.stock && Math.min(product.fakeStock, product.stock) < 5) {
    displayLowStock = Math.min(product.fakeStock, product.stock)
  } else if (product.fakeStock && product.fakeStock < 7) {
    displayLowStock = -1
  } else {
    displayLowStock = 0
  }

  // Helper function to check if product has a specific category
  const hasCategory = (categorySlug: string) => {
    return product.categories?.some(cat => {
      if (typeof cat.category === 'string') {
        return cat.category === categorySlug;
      } else {
        return cat.category.slug === categorySlug;
      }
    });
  };

  return (
    <>
      {mustPickMore ? <p className="text-red-500">Kartınıza ekleyebilmek için {product.bundle?.amount} ürün seçiniz.</p> : null}
      {notInStock ? <p className="text-red-500">Stokta yok.</p> : null}
      {(!product.categories || !hasCategory("2025-ocak")) && displayLowStock ? 
        displayLowStock === -1 ? 
          <p className="text-red-500 text-xs">Tükeniyor...</p> : 
          <p className="text-red-500">Son {displayLowStock} ürün.</p> : 
        null
      }
      <Button
        id="add_to_cart_button"
        onClick={onClickButton}
        disabled={loading || notInStock || mustPickMore || !product.enabled || !enabled}
        className={cn(
          "w-full relative px-2 py-2 sm:px-4 sm:py-3",
          "text-xs sm:text-sm md:text-base transition-all duration-300 ease-in-out",
          "flex items-center justify-center",
          success && "bg-green-500 hover:bg-green-600",
          className
        )}
      >
        <span className="flex items-center justify-center space-x-1 sm:space-x-2">
          {loading && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}
          {success && <CheckIcon className="mr-2 h-4 w-4" />}
          {!loading && !success && <ShoppingCartIcon className="mr-2 h-4 w-4" />}
          <span className="flex-shrink">
            {loading ? "Ekleniyor" : success ? "Eklendi" : "SEPETE EKLE"}
          </span>
        </span>
      </Button>
    </>
  );
};

export default AddToCartButton;