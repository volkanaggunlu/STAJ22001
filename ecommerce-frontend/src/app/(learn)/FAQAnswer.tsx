"use client"

import type React from "react"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FAQAnswerProps {
  answers: { component?: JSX.Element, videoId?: string }[]
}

const FAQAnswer: React.FC<FAQAnswerProps> = ({ answers }) => {
  const [currentStep, setCurrentStep] = useState(0)

  const goToNextStep = () => {
    if ((currentStep < answers.length - 1)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="space-y-4">
      <div className="mb-4">{answers[currentStep].component}</div>
      {answers[currentStep].videoId && (
        <div className="aspect-video">
          <iframe
            id='egitim_videosu'
            width="327" height="582"
            src={`https://www.youtube.com/embed/${answers[currentStep].videoId}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      )}
      <div className="flex justify-between items-center">
        <Button onClick={goToPreviousStep} disabled={currentStep === 0} variant="outline">
          <ChevronLeft className=" h-4 w-4" />
        </Button>
        <span>{currentStep + 1}/{answers.length}</span>
        <Button onClick={goToNextStep} disabled={currentStep === answers.length - 1} >
          <ChevronRight className=" h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export default FAQAnswer

