'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronUp, Snowflake } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Image from 'next/image'

interface Step {
    row: string | null
    instruction: string
    stitches: number | null
}

interface Section {
    name: string
    image: string | null
    recipe: {
        title: string
        steps: Step[]
    }[]
}

export default function KnittingRecipe({ recipe }: { recipe: Section }) {
    const [openSections, setOpenSections] = useState<number[]>([0])
    const [completedSteps, setCompletedSteps] = useState<number>(0)
    const [isAccordionOpen, setIsAccordionOpen] = useState<boolean>(false)

    const toggleSection = (index: number) => {
        setOpenSections(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        )
    }

    const totalSteps = recipe.recipe.reduce((sum, section) => sum + section.steps.length, 0)

    const toggleStep = (sectionIndex: number, stepIndex: number) => {
        const stepNumber = recipe.recipe.slice(0, sectionIndex).reduce((sum, section) => sum + section.steps.length, 0) + stepIndex + 1
        setCompletedSteps(prev =>
            prev >= stepNumber ? stepNumber - 1 : stepNumber
        )
    }

    return (
        <div className="bg-red-400/30 rounded-lg p-4">
            <Card className="">
                {isAccordionOpen ?
                    <Button
                        variant="ghost"
                        className="w-full flex justify-between items-center"
                        onClick={() => setIsAccordionOpen(!isAccordionOpen)}>
                        <p>KÜÇÜLT</p>
                        <ChevronUp className="" />
                    </Button>
                    :
                    <Button
                        variant="ghost"
                        className="w-full flex justify-between items-center"
                        onClick={() => setIsAccordionOpen(!isAccordionOpen)}>
                        <p>GÖR</p>
                        <ChevronDown className="" />
                    </Button>
                }
                <CardHeader className="justify-center">
                    <CardTitle className="text-3xl font-bold text-center">{recipe.name}</CardTitle>
                    {recipe.image && <Image width={250} height={250} src={`/sets/yilbasi/${recipe.image}`} alt={recipe.name} className="rounded-lg self-center" />}
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">İlerleme</span>
                        <span className="text-sm font-medium">{completedSteps}/{totalSteps}</span>
                    </div>
                    <Progress value={(completedSteps / totalSteps) * 100} className="w-full" />
                </CardContent>
            </Card>

            {isAccordionOpen && recipe.recipe.map((section, sectionIndex) => (
                <Card key={sectionIndex} className="mt-4">
                    <CardHeader>
                        <Button
                            variant="ghost"
                            className="w-full flex justify-between items-center"
                            onClick={() => toggleSection(sectionIndex)}
                        >
                            <CardTitle className="text-xl font-semibold">{section.title}</CardTitle>
                            {openSections.includes(sectionIndex) ? <ChevronUp /> : <ChevronDown />}
                        </Button>
                    </CardHeader>
                    {openSections.includes(sectionIndex) && (
                        <CardContent>
                            {section.steps.map((step, stepIndex) => (
                                <div
                                    key={stepIndex}
                                    className="flex flex-row items-center space-x-2 mb-2 cursor-pointer"
                                    onClick={() => toggleStep(sectionIndex, stepIndex)}
                                >
                                    <Snowflake
                                        className={`flex-shrink-0 h-5 w-5 ${completedSteps >= recipe.recipe.slice(0, sectionIndex).reduce((sum, s) => sum + s.steps.length, 0) + stepIndex + 1 ? 'text-blue-500' : 'text-gray-300'}`}
                                    />
                                    <span className={`${completedSteps >= recipe.recipe.slice(0, sectionIndex).reduce((sum, s) => sum + s.steps.length, 0) + stepIndex + 1 ? 'line-through text-gray-500' : ''}`}>
                                        {step.row ? `Sıra ${step.row}: ` : null}{step.instruction}{step.stitches ? ` = ${step.stitches}` : null}
                                    </span>
                                </div>
                            ))}
                        </CardContent>
                    )}
                </Card>
            ))}
        </div>
    )
}

