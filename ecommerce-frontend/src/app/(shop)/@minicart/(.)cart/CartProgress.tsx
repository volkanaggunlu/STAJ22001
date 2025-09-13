"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Truck, Gift, Sparkles, ChevronDown, ChevronUp, Percent, Gem } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CURRENCY_SYMBOL, DISCOUNT_LAST_THRESHOLD, DISCOUNT_MID_THRESHOLD, FREE_ROSE_THRESHOLD, FREE_SHIPPING_THRESHOLD, FREE_MYSTERY_GIFT_THRESHOLD, LAST_THRESHOLD_DISCOUNT_AMOUNT, MID_THRESHOLD_DISCOUNT_AMOUNT } from "@/lib/client-constants"

interface Milestone {
    amount: number
    icon: React.ReactNode
    description: string
    color: string
}

export default function CartProgress({ cartTotal = 0, cartMinusBundle = cartTotal }: { cartTotal?: number, cartMinusBundle?: number }) {
    const [progress, setProgress] = useState(0)
    const [isExpanded, setIsExpanded] = useState(false)

    const milestones: Milestone[] = [
        { amount: FREE_SHIPPING_THRESHOLD, icon: <Truck className="h-4 w-4" />, description: "Ücretsiz Kargo", color: "bg-blue-500" },
        { amount: FREE_ROSE_THRESHOLD, icon: <Gift className="h-4 w-4" />, description: `El İşi Gül`, color: "bg-red-500" },
        { amount: FREE_MYSTERY_GIFT_THRESHOLD, icon: <Gem className="h-4 w-4" />, description: `Gizemli Hediye`, color: "bg-green-500" },
        // { amount: DISCOUNT_MID_THRESHOLD, icon: <Percent className="h-4 w-4" />, description: `${MID_THRESHOLD_DISCOUNT_AMOUNT}${CURRENCY_SYMBOL} İndirim`, color: "bg-green-500" },
        // { amount: DISCOUNT_LAST_THRESHOLD, icon: <Sparkles className="h-4 w-4" />, description: `${LAST_THRESHOLD_DISCOUNT_AMOUNT}${CURRENCY_SYMBOL} İndirim`, color: "bg-purple-500" },
    ]

    useEffect(() => {
        const maxAmount = Math.max(...milestones.map((m) => m.amount))
        // YORUMLU PARÇALAR ESKİDEN SEPETTE TL İNDİRİMİ YAPARKEN KULLANILIRDI
        // if (cartMinusBundle <= DISCOUNT_MID_THRESHOLD && cartTotal >= FREE_SHIPPING_THRESHOLD) {
        //     if (cartTotal >= FREE_ROSE_THRESHOLD) {
        //         setProgress(65)
        //     } else {
        //         setProgress(40)
        //     }
        // } else {
        setProgress((/*cartMinusBundle*/cartTotal / maxAmount) * 100)
        // }
    }, [cartTotal, cartMinusBundle, milestones])

    const cartIncludesBundle = cartTotal !== cartMinusBundle

    return (
        <Card className="w-full max-w-3xl mx-auto">
            <CardContent className="p-6 py-2">
                <div className="flex justify-between items-center mb-1">
                    <div className="flex-row">
                        {
                            cartTotal < FREE_SHIPPING_THRESHOLD
                                ? <p className="text-xs font-medium">Sepete {(FREE_SHIPPING_THRESHOLD - cartTotal).toFixed(2)}{CURRENCY_SYMBOL} daha eklerseniz <strong>KARGO ÜCRETSİZ!</strong></p>
                                : cartTotal < FREE_ROSE_THRESHOLD
                                    ? <p className="text-xs font-medium">Sepete {(FREE_ROSE_THRESHOLD - cartTotal).toFixed(2)}{CURRENCY_SYMBOL} daha eklerseniz <strong>ÜCRETSİZ EL İŞİ GÜL</strong> kazanacaksınız!</p>
                                    : cartTotal < FREE_MYSTERY_GIFT_THRESHOLD
                                        ? <p className="text-xs font-medium">Sepete {(FREE_MYSTERY_GIFT_THRESHOLD - cartTotal).toFixed(2)}{CURRENCY_SYMBOL} daha eklerseniz <strong>GİZEMLİ HEDİYE</strong> kazanacaksınız!</p>
                                        // YORUMLU PARÇALAR ESKİDEN SEPETTE TL İNDİRİMİ YAPARKEN KULLANILIRDI
                                        // : cartMinusBundle < DISCOUNT_MID_THRESHOLD
                                        //     ? <p className="text-xs font-medium">Sepete {(DISCOUNT_MID_THRESHOLD - cartMinusBundle).toFixed(2)}{CURRENCY_SYMBOL} daha eklerseniz <strong>{MID_THRESHOLD_DISCOUNT_AMOUNT}{CURRENCY_SYMBOL}</strong> İNDİRİM!</p>
                                        //     : cartMinusBundle < DISCOUNT_LAST_THRESHOLD
                                        //         ? <p className="text-xs font-medium">Sepete {(DISCOUNT_LAST_THRESHOLD - cartMinusBundle).toFixed(2)}{CURRENCY_SYMBOL} daha eklerseniz <strong>{LAST_THRESHOLD_DISCOUNT_AMOUNT}{CURRENCY_SYMBOL}</strong> İNDİRİM!</p>
                                        : <p className="text-xs font-medium">En iyi teklife ulaştınız!</p>
                        }
                        <p className="text-xs font-medium"></p>
                        {/* {cartIncludesBundle && <p className="text-xs font-light text-gray-500">*İndirimler koleksiyonlarda geçersizdir.</p>} */}
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsExpanded(!isExpanded)}
                        aria-expanded={isExpanded}
                        aria-controls="milestone-details"
                    >
                        {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                        <span className="sr-only">{isExpanded ? "Collapse details" : "Expand details"}</span>
                    </Button>
                </div>
                <div className="relative mb-4">
                    <Progress value={/*cartMinusBundle >= DISCOUNT_LAST_THRESHOLD ? 100 :*/cartTotal >= FREE_MYSTERY_GIFT_THRESHOLD ? 100 : progress} className="h-4" />
                    {milestones.map((milestone, index) => (
                        <motion.div
                            key={index}
                            className={`absolute -top-1 transform -translate-y-1/2 opacity-100`}
                            style={{ left: `${(milestone.amount / FREE_MYSTERY_GIFT_THRESHOLD /*DISCOUNT_LAST_THRESHOLD*/) * 100}%` }}
                            initial={{ scale: 0 }}
                            animate={{ scale: index === 0 || index === 1 ? cartTotal >= milestone.amount ? 1.2 : 1 : /*cartMinusBundle*/ cartTotal >= milestone.amount ? 1.2 : 1 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        >
                            <div
                                className={`rounded-full p-1 ${index === 0 || index === 1 ? cartTotal >= milestone.amount ? milestone.color : "bg-white-color border-2" : /*cartMinusBundle*/ cartTotal >= milestone.amount ? milestone.color : "bg-white-color border-2"}
                                    }`}
                            >
                                {milestone.icon}
                            </div>
                        </motion.div>
                    ))}
                </div>
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            id="milestone-details"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2 mt-2">
                                {milestones.map((milestone, index) => (
                                    <motion.div
                                        key={index}
                                        className={`flex flex-col items-center p-1 rounded-lg ${index === 0 ? cartTotal >= milestone.amount ? milestone.color : "bg-muted" : /*cartMinusBundle*/ cartTotal >= milestone.amount ? milestone.color : "bg-muted"
                                            } transition-colors duration-300`}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <div className="text-white mb-1">{milestone.icon}</div>
                                        <p className="text-sm font-semibold text-white mb-0">{milestone.description}</p>
                                        {(index === 0 ? cartTotal >= milestone.amount : /*cartMinusBundle*/ cartTotal >= milestone.amount) ? (
                                            <motion.div
                                                className="mt-0 bg-white text-black px-3 py-1 rounded-full text-xs"
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                            >
                                                ULAŞILDI!
                                            </motion.div>
                                        ) : (
                                            <p className="text-xs text-white/90">{milestone.amount}{CURRENCY_SYMBOL}+ Sepetlerde</p>
                                        )}
                                    </motion.div>
                                ))}
                                {/* <p className="text-xs m-0 p-0 text-gray-500">*İndirimler koleksiyonlarda geçersizdir.</p> */}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                {/* <p className="text-center text-muted-foreground">
                    Toplam: <span className="font-bold text-foreground">{cartTotal.toFixed(2)}{CURRENCY_SYMBOL}</span>
                </p> */}
            </CardContent>
        </Card>
    )
}