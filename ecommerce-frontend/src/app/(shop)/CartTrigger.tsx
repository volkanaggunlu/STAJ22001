"use client"

import { CartIcon } from "@/assets/icons";
import { ensureCart } from "@/ecommerce/cart";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";


export default function CartTrigger({ itemCount = 0 }: { itemCount?: number }) {
  const pathname = usePathname()
  const [count, setCount] = useState(itemCount)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    ensureCart()
    // Here you would typically fetch the actual cart item count
    // For demonstration, we're just using the prop value
    setCount(itemCount)
  }, [itemCount])

  useEffect(() => {
    setIsAnimating(false)
  }, [pathname])

  if (pathname === '/odeme-basarili' || pathname === '/odeme-basarili-havale' || pathname === '/cart') return null

  return (
    <Link onClick={() => setIsAnimating(true)} href="/cart" scroll={false} className="relative inline-block">
        {isAnimating ? (
          <Loader2 className="h-8 w-8 animate-spin" />
        ) : (
          <CartIcon className="h-8 w-8 text-black hover:text-gray-700 transition-colors" />
        )}      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-black text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  )
}