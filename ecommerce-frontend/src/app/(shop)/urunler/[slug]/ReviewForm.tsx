"use client"

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StarIcon } from 'lucide-react'
import { sendData } from '@/lib/service'
import dompurify from "isomorphic-dompurify"

export function ReviewForm({ productSlug, admin = false }: { productSlug: string, admin?: boolean }) {
    const [isOpen, setIsOpen] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        nameDisplayType: 'first',
        source: 'native',
        rating: 0,
        title: '',
        review: '',
        displayTime: new Date().toISOString(),
        image: null as File | null,
    })
    const [sent, setSent] = useState(false)

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        let { name, value } = e.target
        name = dompurify.sanitize(name)
        value = dompurify.sanitize(value)
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleNameDisplayChange = (value: string) => {
        setFormData(prev => ({ ...prev, nameDisplayType: dompurify.sanitize(value) }))
    }

    const handleSourceChange = (value: string) => {
        setFormData(prev => ({ ...prev, source: dompurify.sanitize(value) }))
    }

    const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, displayTime: dompurify.sanitize(event.target.value) }))
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (!validTypes.includes(file.type)) {
                alert('Lütfen sadece JPG, JPEG, PNG ya da WEBP dosyaları yükle 🙄');
                e.target.value = ''; // Reset input
                return;
            }

            // Check file size
            if (file.size > 1024 * 1024 * 5) {
                alert('Dosya boyutu 5MB\'dan büyük olamaz 😥');
                e.target.value = ''; // Reset input
                return;
            }

            // Check file name
            if (file.name !== dompurify.sanitize(file.name)) {
                alert('Dosya ismi uygun değil')
                e.target.value = ''
                return;
            }
        }

        if (e.target.files) {
            setFormData(prev => ({ ...prev, image: e.target.files![0] }))
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSent(true)

        if (formData.rating === 0) {
            alert('Lütfen bir değerlendirme puanı seçin.')
            setSent(false)
            return
        }

        const data = new FormData()
        Object.entries(formData).forEach(([key, value]) => {
            if (value !== null) {
                if (typeof value === 'number') {
                    data.append(key, value.toString())
                } else {
                    data.append(key, value)
                }
            }
        })
        data.append('productSlug', productSlug)

        try {
            const response = await sendData('review/' + productSlug, data, 'multipart/form-data')
            if (response.productSlug === productSlug) {
                alert('Değerlendirmenizi başarıyla aldık! Siparişinizin varlığını onaylandığımız gibi sonra göstereceğiz! 🎉')
                setIsOpen(false)
            } else {
                console.log("response:", response.productSlug, "productSlug:", productSlug)
                alert('Birşeyler yanlış gitti, lütfen bizimle iletişime geçin.')
            }
        } catch (error) {
            console.error('Error submitting review:', error)
            alert('Birşeyler yanlış, lütfen bizimle iletişime geçin.')
        }
        setSent(false)
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen} >
            <DialogTrigger asChild>
                <Button>Değerlendirme Ekle</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Değerlendirme Ekle</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">İsim*</Label>
                        <Input id="name" name="name" required onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">E-posta* (Sipariş onayı için; Gösterilmeyecektir.)</Label>
                        <Input id="email" name="email" type="email" required onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="nameDisplayType">İsim Görüntüleme Tipi*</Label>
                        <Select name="nameDisplayType" onValueChange={handleNameDisplayChange}>
                            <SelectTrigger>
                                <SelectValue placeholder="Seçiniz" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="full">Tam İsim</SelectItem>
                                <SelectItem value="first">Sadece İlk İsim</SelectItem>
                                <SelectItem value="initials">Baş Harfler</SelectItem>
                                <SelectItem value="anonymous">Anonim</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    {admin && <div className="space-y-2">
                        <Label htmlFor="source">Kaynak*</Label>
                        <Select name="source" onValueChange={handleSourceChange}>
                            <SelectTrigger>
                                <SelectValue defaultValue="native" placeholder="Website" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="native">Website</SelectItem>
                                <SelectItem value="trendyol">Trendyol</SelectItem>
                                <SelectItem value="hepsiburada">HepsiBurada</SelectItem>
                                <SelectItem value="amazon">Amazon</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>}

                    {/* <div className="space-y-2">
                        <Label htmlFor="displayTime">Kaynak*</Label>
                        <Input id='displayTime' name='displayTime' type="date" value={formData.displayTime} onChange={handleDateChange} />
                    </div> */}

                    <div className="space-y-2*">
                        <Label>Değerlendirme*</Label>
                        <div className="flex space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <StarIcon
                                    key={star}
                                    className={`w-6 h-6 cursor-pointer ${formData.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                                        }`}
                                    onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="title">Başlık*</Label>
                        <Input id="title" name="title" required={formData.source === 'native'} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="review">Değerlendirme Metni*</Label>
                        <Textarea id="review" name="review" required onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="image">Medya (İsteğe Bağlı)</Label>
                        <Input id="image" name="image" type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleFileChange} />
                    </div>
                    <Button type="submit" disabled={sent}>Gönder</Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}

