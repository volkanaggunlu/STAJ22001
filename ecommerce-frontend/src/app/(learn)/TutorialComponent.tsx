"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, HelpCircle, Hand, Check, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import YouTubePlayer from "./YoutubePlayer"
import { Section, Lesson } from "./temp"
import { usePathname, useRouter } from "next/navigation"
import PrimaryLinkButton from "@/components/atoms/PrimaryLinkButton"

function TutorialHero({ heroData, setVideoNo, setSectionNo, setTopicNo, setIsPlaying }: { heroData: { oldVideoURL: string, imgAlt: string, imgSrc: string }, setVideoNo: React.Dispatch<React.SetStateAction<number>>, setSectionNo: React.Dispatch<React.SetStateAction<number>>, setTopicNo: React.Dispatch<React.SetStateAction<number>>, setIsPlaying: React.Dispatch<React.SetStateAction<boolean>> }) {
    const pathname = usePathname()

    return (
        <div className="relative w-full h-full bg-gray-100 rounded-xl shadow-lg">
            <div className="flex flex-row items-center justify-between p-4 absolute top-0 left-0 w-full z-10 text-black-color">
                <Link href="/" className="p-2">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <div className="flex gap-2 ">
                    <PrimaryLinkButton href={"eski" + pathname} className="font-medium" newTab={false}>
                        Eski videoya git
                    </PrimaryLinkButton>
                    {/* <Link href={""}>
                        <HelpCircle className="h-5 w-5" />
                    </Link> */}
                </div>
            </div>

            <Image
                src={heroData.imgSrc}
                alt={heroData.imgAlt}
                width={1080}
                height={1080}
                className="w-full aspect-square"
                priority
            />

            <div className="absolute -bottom-5 w-full flex flex-row items-center justify-center">
                <Button onClick={() => {
                    localStorage.setItem(`${pathname}_lastPlayed`, JSON.stringify({ sectionId: "0-0", videoNo: 0 }))
                    setTopicNo(() => 0)
                    setSectionNo(() => 0)
                    setVideoNo(() => 0)
                    setIsPlaying(() => true)
                }} size="lg" className="rounded-full tracking-wide bg-black-color hover:bg-gray-800 text-white px-8 font-bold">
                    HADİ BAŞLAYALIM
                </Button>
            </div>

            {/* <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                <span className="text-sm">Right-handed</span>
                <Hand className="h-4 w-4" />
            </div> */}
        </div>
    )
}

function ShortVideoHeap({ lesson, topicIndex, section, sectionIndex, setVideoNo, setSectionNo, setTopicNo, setIsPlaying }: { lesson: Lesson, topicIndex: number, section: Section, sectionIndex: number, setVideoNo: React.Dispatch<React.SetStateAction<number>>, setSectionNo: React.Dispatch<React.SetStateAction<number>>, setTopicNo: React.Dispatch<React.SetStateAction<number>>, setIsPlaying: React.Dispatch<React.SetStateAction<boolean>> }) {

    const router = useRouter()
    const [lastPlayed, setLastPlayed] = useState<{ sectionId: string; videoNo: number } | null>(null)
    const [finished, setFinished] = useState<boolean>(false)

    const pathname = usePathname()

    useEffect(() => {
        // Access localStorage only on the client-side
        const storedLastPlayed = localStorage.getItem(`${pathname}_lastPlayed`)
        const storedFinished = localStorage.getItem(`${pathname}_finished`)

        if (storedLastPlayed) {
            setLastPlayed(JSON.parse(storedLastPlayed))
        }

        if (storedFinished) {
            setFinished(JSON.parse(storedFinished).includes(section.id))
        }
    }, [section.id])

    const setInitialVideo = () => {
        if (lastPlayed && lastPlayed.sectionId === section.id) {
            setTopicNo(topicIndex)
            setSectionNo(sectionIndex)
            setVideoNo(lastPlayed.videoNo)
            setIsPlaying(true)
            return
        }

        setTopicNo(topicIndex)
        setSectionNo(sectionIndex)
        setVideoNo(0)
        const newLastPlayed = { sectionId: section.id, videoNo: 0 }
        setLastPlayed(newLastPlayed)
        localStorage.setItem(`${pathname}_lastPlayed`, JSON.stringify(newLastPlayed))

        if (section.shortVideos[0].final) {
            router.push(lesson.link + "/son")
        } else {
            setIsPlaying(true)
        }
    }

    return (
        <div
            onClick={setInitialVideo}
            key={`${topicIndex}-${sectionIndex}-0`}
            className="flex items-center gap-4 px-4 py-2 hover:bg-gray-50 cursor-pointer"
        >
            <div className="w-8 h-8 flex items-center justify-center">
                {finished ? (
                    <div className="bg-teal-400 w-8 h-8 rounded-lg flex items-center justify-center">
                        <Check className="h-5 w-5 text-white" />
                    </div>
                ) : (
                    <div className="bg-[#003344] w-8 h-8 rounded-lg flex items-center justify-center">
                        <Play className="h-5 w-5 text-white" />
                    </div>
                )}
            </div>
            <div className="flex-1">
                <p className="font-medium">{section.name}</p>
                {lastPlayed && lastPlayed.sectionId === section.id && !finished && (
                    <p className="text-sm text-gray-500">
                        Son oynatılan, {lastPlayed.videoNo + 1}/{section.shortVideos.length} izledin
                    </p>
                )}
            </div>
        </div>
    )
}

function TutorialContent({ lesson, setVideoNo, setSectionNo, setTopicNo, setIsPlaying }: { lesson: Lesson, setVideoNo: React.Dispatch<React.SetStateAction<number>>, setSectionNo: React.Dispatch<React.SetStateAction<number>>, setTopicNo: React.Dispatch<React.SetStateAction<number>>, setIsPlaying: React.Dispatch<React.SetStateAction<boolean>> }) {


    return (
        <Accordion type="single" collapsible className="w-full max-w-md px-4" defaultValue="step-1">
            {lesson.topics.map((topic, topicIndex) => (
                <AccordionItem key={topicIndex} value={`step-${topicIndex + 1}`}>
                    <AccordionTrigger className="hover:no-underline">
                        <span className="flex items-center gap-4">
                            <span className="font-bold">{topicIndex + 1}.</span>
                            <span className="font-bold">{topic.name}</span>
                        </span>
                    </AccordionTrigger>
                    <AccordionContent>
                        {topic.sections.map((section, sectionIndex) => (
                            <ShortVideoHeap key={sectionIndex} lesson={lesson} topicIndex={topicIndex} section={section} sectionIndex={sectionIndex} setVideoNo={setVideoNo} setSectionNo={setSectionNo} setTopicNo={setTopicNo} setIsPlaying={setIsPlaying} />
                        ))}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    )
}


export default function TutorialComponent({ lesson, heroData }: { lesson: Lesson, heroData: { imgSrc: string, oldVideoURL: string, imgAlt: string } }) {
    const [videoNo, setVideoNo] = useState(0)
    const [sectionNo, setSectionNo] = useState(0)
    const [topicNo, setTopicNo] = useState(0)
    const [isPlaying, setIsPlaying] = useState(false)



    if (isPlaying) {
        return <YouTubePlayer lesson={lesson} videoNo={videoNo} sectionNo={sectionNo} topicNo={topicNo} setVideoNo={setVideoNo} setSectionNo={setSectionNo} setTopicNo={setTopicNo} />
    }

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="min-h-screen min-w-80 max-w-96 border-gray-200 border-2 rounded-xl">

                {/* Main Content */}
                <main className="">
                    <div className="flex flex-col items-center gap-6">
                        {/* Hero */}
                        <TutorialHero heroData={heroData} setVideoNo={setVideoNo} setSectionNo={setSectionNo} setTopicNo={setTopicNo} setIsPlaying={setIsPlaying} />

                        {/* Steps Accordion */}
                        <TutorialContent lesson={lesson} setVideoNo={setVideoNo} setSectionNo={setSectionNo} setTopicNo={setTopicNo} setIsPlaying={setIsPlaying} />
                    </div>
                </main>
            </div>
        </div>
    )
}

