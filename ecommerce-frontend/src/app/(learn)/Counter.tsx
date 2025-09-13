"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Minus, Plus, CheckCircle2, Move, ChevronUp, ChevronDown } from "lucide-react"
import confetti from "canvas-confetti"

interface CrochetCounterProps {
    startScore?: number
    targets: { round?: number, score: number }[],
    reset?: boolean,
}

export default function CrochetCounter({ startScore = 0, targets, reset }: CrochetCounterProps) {
    const [count, setCount] = useState(startScore)
    const [isTargetReached, setIsTargetReached] = useState(false)
    const [hasConfettiTriggered, setHasConfettiTriggered] = useState(false)
    const [isVisible, setIsVisible] = useState(false)
    const [target, setTarget] = useState(targets[0])
    const [targetIndex, setTargetIndex] = useState(0)

    useEffect(() => {
        const targetReached = count === target.score
        setIsTargetReached(targetReached)

        if (targetReached && !hasConfettiTriggered) {

            if (targetIndex + 1 >= targets.length) {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                })
                setHasConfettiTriggered(true)
                setIsTargetReached(true)
                return;
            }

            setCount(0)
            setTarget(targets[targetIndex + 1])
            confetti({
                particleCount: 10,
                spread: 70,
                origin: { y: 0.6 },
            })
            setIsTargetReached(false)
            setTargetIndex(targetIndex + 1)
        }
    }, [count, target, hasConfettiTriggered])

    useEffect(() => {
        if (reset) {
            setCount(0)
            setTarget(targets[0])
            setTargetIndex(0)
            setIsTargetReached(false)
            setHasConfettiTriggered(false)
        }
    }, [reset, targets])

    const increment = () => setCount((prev) => Math.min(target.score, prev + 1))
    const decrement = () => setCount((prev) => Math.max(0, prev - 1))

    const progress = (count / target.score) * 100

    const toggleVisibility = () => setIsVisible((prev) => !prev)

    return (
        <div
            className="fixed bottom-16 left-1/2 -translate-x-1/2 z-30 transition-all duration-300 ease-in-out"
            style={{ transform: `translate(-50%, ${isVisible ? "0" : "calc(100% - 3rem)"})` }}
        >
            <div
                className="py-4 bg-pink-50 text-pink-500 rounded-t-xl cursor-pointer flex items-center justify-center"
                onClick={toggleVisibility}
            >
                Sayaç
                {isVisible ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
            </div>
            <Card className="w-48 max-w-xs bg-pink-50 shadow-md rounded-t-none overflow-hidden">

                <CardContent className="p-4 pb-1 pt-4">
                    <div className="flex flex-col text-lg font-semibold text-pink-500 text-center mb-2">
                        {targets.length > 1 && <p className="font-normal">{target.round + ". Sıra" + " / " + targets[targets.length - 1].round}</p>}
                        <p>{count} / {target.score} ilmek</p>
                    </div>
                    <div className="flex items-center justify-center py-2">
                        <div className="relative w-20 h-20 flex items-center justify-center">
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                <circle
                                    className="text-pink-200"
                                    strokeWidth="10"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="40"
                                    cx="50"
                                    cy="50"
                                />
                                <circle
                                    className="text-pink-500 transition-all duration-300 ease-in-out"
                                    strokeWidth="10"
                                    strokeDasharray={40 * 2 * Math.PI}
                                    strokeDashoffset={40 * 2 * Math.PI * ((100 - progress) / 100)}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="40"
                                    cx="50"
                                    cy="50"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center justify-center">
                                <div className="text-2xl font-bold text-pink-700">{count}</div>
                                {isTargetReached && <CheckCircle2 className="text-green-500 mt-1 animate-bounce" size={16} />}
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center space-x-4 mb-4">
                        <Button
                            onClick={decrement}
                            className="bg-pink-400 hover:bg-pink-500 text-white rounded-full w-12 h-12 flex items-center justify-center shadow transition-transform transform active:scale-95"
                            disabled={count === 0}
                        >
                            <Minus size={24} />
                        </Button>
                        <Button
                            onClick={increment}
                            className="bg-pink-400 hover:bg-pink-500 text-white rounded-full w-12 h-12 flex items-center justify-center shadow transition-transform transform active:scale-95"
                            disabled={isTargetReached}
                        >
                            <Plus size={24} />
                        </Button>
                    </div>
                    {/* <div className="cursor-move flex flex-row gap-1 justify-center items-center">
            <Move className="text-pink-500 w-4 h-4" />
            <span className="text-pink-500 text-xs">Beni sürükleyerek taşı</span>
          </div> */}
                </CardContent>
            </Card>
        </div>
    )
}

