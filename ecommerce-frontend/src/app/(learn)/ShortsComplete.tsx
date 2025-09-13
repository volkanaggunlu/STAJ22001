"use client"

import { useState } from "react"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import Image from "next/image"
import { ArrowRight, Star } from "lucide-react"
import Link from "next/link"
import { PHONE_NUMBER } from "@/lib/client-constants"

export default function TutorialCompletion({
  storeReviewURLs,
  neredenAldinText,
  link,
}: {
  storeReviewURLs: { website: string; trendyol: string; hepsiburada: string; physical: string }
  neredenAldinText: string
  link: string
}) {
  const [selectedStore, setSelectedStore] = useState<string>("")
  const [page, setPage] = useState(0)

  const STORE_OPTIONS = [
    { value: "website", label: "www.selfyarns.com" },
    { value: "trendyol", label: "Trendyol" },
    { value: "hepsiburada", label: "Hepsiburada" },
    { value: "physical", label: "Fiziksel Mağazalar" },
  ] as const

  const handleContinue = () => {
    if (page === 0) {
      setPage(page + 1)
    } else if (page === 1) {
      window.open(link, "_blank")
    }
  }

  if (page) {
    return (
      <div className="min-h-screen bg-gray-50 w-full flex flex-col">
        <Card className="flex-grow flex flex-col justify-between w-full max-w-md mx-auto shadow-lg">
          <div>
            <CardHeader className="text-center space-y-6">
              <div className="relative h-28 w-full">
                <Image src="/logo.svg" alt="Self Yarns" priority fill className="object-contain" />
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900">🎬 Eğitimin Devamı</h1>
                <p className="text-gray-600 text-sm">Kısa form içerikler test aşamasında</p>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-center text-gray-600">
                Eğitimin kalanında tek, uzun bir video olacak. Kısa videoları tercih ediyorsan lütfen{" "}
                <Link
                  className="underline text-blue-500"
                  target="_blank"
                  href={storeReviewURLs[selectedStore as keyof typeof storeReviewURLs]}
                >
                  değerlendirme bırak
                </Link>{" "}
                veya{" "}
                <Link className="underline text-blue-500" target="_blank" href={`https://wa.me/${PHONE_NUMBER}`}>
                  bize bildir
                </Link>
                !
              </p>
              <p className="text-sm text-center text-gray-500">
                Geribildirimlerinize göre ileride tüm içeriği kısa formda sunacağız! 🚀
              </p>
            </CardContent>
          </div>

          <CardFooter className="mt-auto mb-12">
            <Button onClick={handleContinue} className="w-full" variant={"outline"}>
              Eğitime Devam Et
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full flex flex-col">
      <Card className="flex-grow flex flex-col justify-between w-full max-w-md mx-auto shadow-lg">
        <div>
          <CardHeader className="text-center space-y-6">
            <div className="relative h-28 w-full">
              <Image src="/logo.svg" alt="Self Yarns" priority fill className="object-contain" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-gray-900">😱😱 Çok İyi Gidiyorsun!</h1>
              <p className="text-gray-600 text-sm">Örgü dünyasınının yeni yıldızı 🌟</p>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 text-center">{neredenAldinText}</label>
              <Select onValueChange={setSelectedStore} value={selectedStore}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Dükkan seçiniz..." />
                </SelectTrigger>
                <SelectContent>
                  {STORE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value} className="py-4">
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </div>

        <CardFooter className="mt-auto flex flex-col gap-4">
          {selectedStore ? (
            <Link
              className="w-full"
              href={storeReviewURLs[selectedStore as keyof typeof storeReviewURLs] + "#reviews"}
              target="_blank"
            >
              <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white">
                <Star className="w-4 h-4 mr-2" />
                Değerlendirme bırak!
              </Button>
            </Link>
          ) : (
            <Button
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
              disabled
            >
              <Star className="w-4 h-4 mr-2" />
              Değerlendirme bırak!
            </Button>
          )}
          <Button onClick={handleContinue} variant={"outline"} disabled={!selectedStore} className="w-full">
            Örgüye devam!
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <p className="text-xs text-center text-gray-500 px-4 mb-12">
            SIR: Küçük işletmemizin 5 kişilik kardeş ve kuzen ekibinden oluştuğunu biliyor muydun? 🤗
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

