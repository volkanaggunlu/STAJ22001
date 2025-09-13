import PrimaryLinkButton from '@/components/atoms/PrimaryLinkButton'
 
export default function NotFound() {
  return (
    <div className="flex items-center justify-center flex-col gap-8 h-screen w-screen">
      <h2>404 Sayfa Bulunamadı</h2>
      <PrimaryLinkButton href="/" newTab={false} className="w-auto" >Ana Sayfaya Dön</PrimaryLinkButton>
    </div>
  )
}