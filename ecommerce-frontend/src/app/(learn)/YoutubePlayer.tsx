"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, HelpCircle, Link2, RotateCcw, X } from "lucide-react"
import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { Lesson } from "./temp"
import dynamic from 'next/dynamic'
import { redirect, usePathname } from "next/navigation"
import FAQModal from "./FAQModal"

const CrochetCounter = dynamic(() => import('./Counter'), { ssr: false })

declare global {
  interface Window {
    YT: any
    onYouTubeIframeAPIReady: () => void
  }
}

interface YouTubePlayerProps {
  lesson: Lesson
  topicNo: number
  sectionNo: number
  videoNo: number
  setTopicNo: React.Dispatch<React.SetStateAction<number>>
  setSectionNo: React.Dispatch<React.SetStateAction<number>>
  setVideoNo: React.Dispatch<React.SetStateAction<number>>
}

const YouTubePlayer: React.FC<YouTubePlayerProps> = ({ lesson, topicNo, sectionNo, videoNo, setTopicNo, setSectionNo, setVideoNo }) => {
  const playerRef = useRef<any>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [playerReady, setPlayerReady] = useState(false)
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false)
  const [isVideoEnded, setIsVideoEnded] = useState(false)

  const pathname = usePathname()

  useEffect(() => {
    // Load the YouTube Player API script
    const tag = document.createElement("script")
    tag.src = "https://www.youtube.com/iframe_api"
    const firstScriptTag = document.getElementsByTagName("script")[0]
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)

    // Initialize the player when the API is ready
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("youtube-player", {
        height: "560",
        width: "315",
        videoId: lesson.topics[0].sections[0].shortVideos[0].videoId,
        playerVars: {
          autoplay: 1,
          playsinline: 1,

        },
        events: {
          onReady: () => setPlayerReady(true),
          onStateChange: onPlayerStateChange,
        },
      })
    }

    // Cleanup function
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy()
      }
    }
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (playerReady) {
      interval = setInterval(() => {
        const time = playerRef.current.getCurrentTime()
        setCurrentTime(time)
      }, 1000)
    }

    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [playerReady])

  const onPlayerStateChange = (event: any) => {
    if (event.data === window.YT.PlayerState.PLAYING) {
      // Video is playing
      if (isVideoEnded) {
        setIsVideoEnded(false)
      }
    } else if (event.data === window.YT.PlayerState.PAUSED) {
      // Video is paused
    } else if (event.data === window.YT.PlayerState.ENDED) {
      // Video has ended
      setIsVideoEnded(true)
    }
  }

  const resetVideo = () => {
    if (playerRef.current) {
      playerRef.current.seekTo(0)
      playerRef.current.playVideo()
      setIsVideoEnded(false)
    }
  }

  const getOverlay = () => {
    if (isVideoEnded) {
      return (
        <div className="absolute top-0 left-0 w-full h-full bg-black flex items-center justify-center">
          <Button 
            onClick={resetVideo}
            className="bg-black hover:bg-black active:bg-black text-white px-8 py-4 rounded-lg text-lg font-semibold flex items-center gap-2"
          >
            <RotateCcw className="w-24 h-24" />
          </Button>
        </div>
      )
    }
    const overlays = lesson.topics[topicNo].sections[sectionNo].shortVideos[videoNo].overlays

    return (
      <div className="absolute top-[15%] text-center w-full">
        {overlays.map((overlay, index) => {
          const start = overlay.start
          const end = overlay.end

          if (currentTime >= start && currentTime <= end) {
            return (
              overlay.size !== "link" ? <p key={index} className={overlay.size === "large" ? "text-black text-center font-semibold text-2xl" : overlay.size === "medium" ? "text-black text-center font-medium text-lg" : "text-black text-center font-semibold text-sm"}>
                {overlay.text}
              </p> : <a className="rounded-md inline-flex flex-row justify-center items-center text-white bg-pink-400 p-2 px-4 text-sm gap-2" href="https://youtu.be/h1vldvqjLTA" target="_blank">
                <Link2 className="w-4 h-4" />
                {overlay.text}
              </a>
            )
          }

          return null
        })}
      </div>
    )
  }

  const onClose = () => {
    window.location.reload()
  }

  const loadVideo = useCallback(
    (t: number, s: number, v: number) => {
      playerRef.current.loadVideoById(lesson.topics[t].sections[s].shortVideos[v].videoId)
    },
    [lesson, playerRef],
  )

  useEffect(() => {
    if (playerReady && !lesson.topics[topicNo].sections[sectionNo].shortVideos[videoNo].final) {
      loadVideo(topicNo, sectionNo, videoNo)
      setIsVideoEnded(false)
    } else if (lesson.topics[topicNo].sections[sectionNo].shortVideos[videoNo].final) {
      redirect(lesson.link + "/son")
    }
  }, [playerReady, topicNo, sectionNo, videoNo, loadVideo])

  const onPrev = useCallback(() => {
    if (videoNo > 0) {
      setVideoNo((prev) => {
        localStorage.setItem(`${pathname}_lastPlayed`, JSON.stringify({ sectionId: lesson.topics[topicNo].sections[sectionNo].id, videoNo: prev - 1 }))
        const newVideoNo = prev - 1
        loadVideo(topicNo, sectionNo, newVideoNo)
        return newVideoNo
      })
    } else if (sectionNo > 0) {
      setSectionNo((prev) => {
        const newSectionNo = prev - 1
        const newVideoNo = lesson.topics[topicNo].sections[newSectionNo].shortVideos.length - 1
        setVideoNo(newVideoNo)
        loadVideo(topicNo, newSectionNo, newVideoNo)
        return newSectionNo
      })
    } else if (topicNo > 0) {
      setTopicNo((prev) => {
        const newTopicNo = prev - 1
        const newSectionNo = lesson.topics[newTopicNo].sections.length - 1
        const newVideoNo = lesson.topics[newTopicNo].sections[newSectionNo].shortVideos.length - 1
        setSectionNo(newSectionNo)
        setVideoNo(newVideoNo)
        loadVideo(newTopicNo, newSectionNo, newVideoNo)
        return newTopicNo
      })
    }
  }, [videoNo, sectionNo, topicNo, lesson, loadVideo, setSectionNo, setVideoNo, setTopicNo])

  const onNext = useCallback(() => {
    if (videoNo < lesson.topics[topicNo].sections[sectionNo].shortVideos.length - 1) {
      setVideoNo((prev) => {
        localStorage.setItem(`${pathname}_lastPlayed`, JSON.stringify({ sectionId: lesson.topics[topicNo].sections[sectionNo].id, videoNo: prev + 1 }))
        const newVideoNo = prev + 1
        return newVideoNo
      })
    } else if (sectionNo < lesson.topics[topicNo].sections.length - 1) {
      setSectionNo((prev) => {
        const finishedItems = JSON.parse(localStorage.getItem(`${pathname}_finished`) || "[]");
        const currentSectionId = lesson.topics[topicNo].sections[sectionNo].id;

        if (!finishedItems.includes(currentSectionId)) {
          finishedItems.push(currentSectionId);
          localStorage.setItem(`${pathname}_finished`, JSON.stringify(finishedItems));
        }

        localStorage.setItem(`${pathname}_lastPlayed`, JSON.stringify({ sectionId: lesson.topics[topicNo].sections[prev + 1].id, videoNo: 0 }))
        const newSectionNo = prev + 1
        setVideoNo(0)
        return newSectionNo
      })
    } else if (topicNo <= lesson.topics.length - 1) {
      setTopicNo((prev) => {
        const finishedItems = JSON.parse(localStorage.getItem(`${pathname}_finished`) || "[]");
        const currentSectionId = lesson.topics[topicNo].sections[sectionNo].id;

        if (!finishedItems.includes(currentSectionId)) {
          finishedItems.push(currentSectionId);
          localStorage.setItem(`${pathname}_finished`, JSON.stringify(finishedItems));
        }

        // if this was the last topic, redirect.
        if (prev === lesson.topics.length - 1) {
          redirect("/magaza/orgu-ogrenme-setleri")
        }

        const newTopicNo = prev + 1
        setSectionNo(0)
        setVideoNo(0)
        return newTopicNo
      })
    }
  }, [videoNo, sectionNo, topicNo, lesson, loadVideo, setSectionNo, setVideoNo, setTopicNo])

  const onHelp = () => {
    // This should open up a modal from which many frequently asked questions can be accessed
    // When clicking on a question the content of the modal will change to the answer of the question
    // The answer may be in text or a video

    playerRef.current.pauseVideo()
    setIsHelpModalOpen(true)

  }

  return (
    <div className="z-20 absolute top-0 left-0 w-full h-full flex flex-col">
      <div className="z-30 absolute w-full bg-opacity-0 flex justify-between top-0 p-4">

        <div className="bg-white bg-opacity-80 rounded-md px-2">
          <span className="font-semibold text-black-color">{videoNo + 1}/{lesson.topics[topicNo].sections[sectionNo].shortVideos.length} - {lesson.topics[topicNo].sections[sectionNo].name}</span>
        </div>
        <div onClick={onClose} className="cursor-pointer">
          <X className="text-white" />
        </div>
      </div>
      <div className="flex relative h-full">
        <div id="youtube-player" className="absolute top-0 left-0 h-full w-full" />
        {playerReady && getOverlay()}
        {lesson.topics[topicNo].sections[sectionNo].shortVideos[videoNo].counter && <CrochetCounter startScore={lesson.topics[topicNo].sections[sectionNo].shortVideos[videoNo].counter.start} targets={lesson.topics[topicNo].sections[sectionNo].shortVideos[videoNo].counter.targets} reset={lesson.topics[topicNo].sections[sectionNo].shortVideos[videoNo].counter.reset} />}
      </div>
      <div className=/*absolute bottom-0 w-full */"z-40 flex justify-between bg-black-color">
        <div className="p-4 " onClick={onPrev} >
          <ArrowLeft className="text-white w-8 h-8 cursor-pointer" />
        </div>
        <div className="p-4 " onClick={onHelp} >
          <HelpCircle className="text-white w-8 h-8 cursor-pointer" />
        </div>
        <div className="p-4 " onClick={onNext} >
          <ArrowRight className="text-white w-8 h-8 cursor-pointer" />
        </div>
      </div>
      <FAQModal isOpen={isHelpModalOpen} onClose={() => {
        setIsHelpModalOpen(false)
        playerRef.current.playVideo()
      }} />
    </div>
  )
}

export default YouTubePlayer