import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Video, Share2, Eye } from "lucide-react"

export default function Component() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-500 to-indigo-600 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Sürpriz Teklif: 50% İndirim!</CardTitle>
          <CardDescription className="text-lg mt-2">
            Yaratıcılığını konuştur, bir sonraki alışverişinde %50 indirim kazan!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-left font-semibold">
            Sonraki alışverişinde %50 indirim kazanmak için aşağıdaki adımları takip et:
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start space-x-2">
              <Video className="w-5 h-5 mt-1 text-green-500" />
              <div>
                <h3 className="font-semibold">İçerik Üret</h3>
                <p className="text-sm text-muted-foreground">Ürünlerimizi gösteren bir video içerik üretin.</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <Share2 className="w-5 h-5 mt-1 text-blue-500" />
              <div>
                <h3 className="font-semibold">Herkese Açık Paylaş</h3>
                <p className="text-sm text-muted-foreground">Videoyu herkese açık profilinizde paylaşın.</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <Eye className="w-5 h-5 mt-1 text-purple-500" />
              <div>
                <h3 className="font-semibold">Görünürlük Sağla</h3>
                <p className="text-sm text-muted-foreground">Videonuzun 100+ izlenmeye ulaştığından emin olun.</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-5 h-5 mt-1 text-yellow-500" />
              <div>
                <h3 className="font-semibold">Kodunuzu Alın</h3>
                <p className="text-sm text-muted-foreground">Bize videonuzun linkini iletin. Doğrulandıktan sonra, %50 indirim kodunu size göndereceğiz.</p>
              </div>
            </div>
          </div>
          <div className="bg-muted p-4 rounded-lg mt-6">
            <h4 className="font-semibold mb-2">Önemli Notlar:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Video, ürünlerimizi yaratıcı bir şekilde içermelidir.</li>
              <li>Doğrulama için sosyal medya profiliniz herkese açık olmalıdır.</li>
              <li>100+ görüntüleme, gönderiden itibaren 30 gün içinde elde edilmelidir.</li>
              <li>Şartlar ve koşullarımıza tabi olarak, paylaşılan her video için bir indirim kodu verilecektir.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}