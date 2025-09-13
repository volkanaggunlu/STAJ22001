"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CircuitBoard, Cpu, Wrench, Printer} from "lucide-react";
import { Electrolize } from "next/font/google";
import { useEffect, useState } from "react";
import type {EmblaCarouselType} from "embla-carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselApi
} from "@/components/ui/carousel"


const carouselImages = [
  "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=800&h=600&fit=crop&auto=format", // Arduino ve elektronik komponentler
  "https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?w=800&h=600&fit=crop&auto=format", // 3D yazıcı ile baskı yapılan nesne
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop&auto=format", // Robotik el/yapay zeka
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format", // Elektronik devre breadboard
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&h=600&fit=crop&auto=format"  // IoT sensörleri ve bağlantılar
]


export default function HeroSection() {
 
 // Slider otomatik
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null> (null)
  useEffect(()=>{
    if(!emblaApi) return

      const interval = setInterval(() => {
        if(emblaApi.canScrollNext()) {
          emblaApi.scrollNext()
        } else{
          emblaApi.scrollTo(0)
        }
      },5000)

      return () => clearInterval(interval)
  },[emblaApi])
 

  return (
    <div className="w-full bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 text-slate-900">
      {/* Main Hero Section */}
      <div className="container mx-auto px-4 py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-amber-600 justify-center lg:justify-start">
                <CircuitBoard className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">
                  Elektronik & Teknoloji Mağazası
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  Teknoloji
                </span>
                <span className="text-slate-800">  Dünyasına</span>
                <br />
                <span className="bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">Hoş Geldin</span>
              </h1>
              
              <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Arduino'dan 3D baskıya, mini robotlardan elektronik komponentlere. 
                Projelerini hayata geçirmek için ihtiyacın olan her şey burada!
              </p>
            </div>

            {/* Feature Icons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-lg mx-auto lg:max-w-none lg:mx-0">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-xs sm:text-sm text-slate-700 font-medium">Arduino & Pi</span>
              </div>
              
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center shadow-lg">
                  <CircuitBoard className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-xs sm:text-sm text-slate-700 font-medium">Elektronik</span>
              </div>
              
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Printer className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-xs sm:text-sm text-slate-700 font-medium">3D Baskı</span>
              </div>
              
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Wrench className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-xs sm:text-sm text-slate-700 font-medium">DIY Setler</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto lg:max-w-none lg:mx-0">
              <Link href="/magaza" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold group shadow-lg hover:shadow-xl transition-all">
                  Ürünleri Keşfet
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              <Link href="#categories" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold transition-all">
                  Kategorileri Gör
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Visual */}
            <div className="relative w-11/12 aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl" >
            <Carousel setApi={(api)=>{
              if(api) setEmblaApi(api)
            }}>
              <CarouselContent>
                {carouselImages.map((src, index) => {
                  const altTexts = [
                    "Arduino ve elektronik komponentler - DIY elektronik projeler",
                    "3D yazıcı ve 3D baskı teknolojisi - Prototiplerinizi hayata geçirin",
                    "Robotik projeler ve otomasyon - Akıllı cihazlar yapın",
                    "Elektronik devre ve breadboard - Devre tasarımı öğrenin",
                    "IoT cihazları ve sensörler - Akıllı ev projeleri"
                  ];
                  
                  return (
                    <CarouselItem key={index}>
                      <div className= "relative w-full aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl border-4 border-amber-200">
                        <Image
                          src={src}
                          alt={altTexts[index]}
                          fill
                          className="object-cover"
                          priority={index===0}
                        />
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious className="absolute top-1/2 left-4 -translate-y-1/2 bg-amber-500/80 hover:bg-amber-600/90 text-white border-none shadow-lg"
                style={{ backdropFilter: 'blur(6px)' }}
                aria-label="Previous Slide"/>
              <CarouselNext className="absolute top-1/2 right-4 -translate-y-1/2 bg-amber-500/80 hover:bg-amber-600/90 text-white border-none shadow-lg"
                style={{ backdropFilter: 'blur(6px)' }}
                aria-label="Next Slide"/>
              
            </Carousel>
          </div>
        </div>
      </div>

      {/* Features Strip */}
      <div className="border-t border-amber-300/50 bg-gradient-to-r from-yellow-100 to-amber-100">
        <div className="container mx-auto px-4 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-800 text-sm sm:text-base">Güvenli Alışveriş</h3>
              <p className="text-xs sm:text-sm text-slate-600">SSL sertifikası ile güvenli alışveriş</p>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-800 text-sm sm:text-base">Hızlı Teslimat</h3>
              <p className="text-xs sm:text-sm text-slate-600">1-2 iş günü içinde</p>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-800 text-sm sm:text-base">Teknik Destek</h3>
              <p className="text-xs sm:text-sm text-slate-600">Projende yardıma mı ihtiyacın var?</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 