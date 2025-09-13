import { getProductBySlug, getReviewsBySlug, getReviewStatsBySlug } from '@/ecommerce/products';
import ProductContainer from './ProductContainer';
import BaseSuspense from '@/components/atoms/BaseSuspense';
import type { Metadata } from 'next'
import { formatImageURL } from '@/lib/shared/utils';
import StructuredData from './StructuredData';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const product = await getProductBySlug(params.slug)

    // Ürün bulunamadığında notFound() çağır
    if (!product) {
        notFound()
    }

    const isOrguSeti = !product.categories?.every(category => category.category !== "setler")
    const isHazirAmigurumi = !product.categories?.every(category => category.category !== "hazir-amigurumi")
    const isIp = !product.categories?.every(category => category.category !== "ipler")

    const siteUrl = process.env.NEXT_PUBLIC_NEXT_BASE_URL || 'http://localhost:3000'; // Your production URL

    const ogImage =
        isIp ? "" :
            `${siteUrl}/api/product-images/${params.slug}/${product.images?.find(image => image.isThumbnail)?.filename}` ||
            `${siteUrl}/api/product-images/${params.slug}/${product.images && product.images[0]?.filename}` ||
            '/videos/shorts/pengisu-orgu-ogrenme-seti-thumbnail-lossy-85.webp'


    const description =
        isIp ? ' Self Yarns örgü ipleri ile hayal gücünü serbest bırak! Kendin yap projelerin için mükemmel örgü ipleri. Self Yarns\'ın sevilen örgü ip koleksiyonunu keşfet!' :
            isOrguSeti ?
                product.name + ' örgü seti, hem eğlenceli hem öğretici! Self Yarns\'ın sevilen amigurumi kitleriyle yeni bir hobi edin!' :
                isHazirAmigurumi ?
                    product.name + ', özenle örülmüş hazır bir amigurumi kit oyuncağı. Self Yarns\'ın sevilen örgü kiti koleksiyonundan sevdiklerine harika bir hediye!' :
                    product.name + ' Self Yarns amigurumi kitleri ile örgü örmeyi öğren!'

    const title =
        isIp ? 'Self Yarns | ' + 'Örgü İpleri' :
            'Self Yarns | ' + product.name + (
                isOrguSeti ? ' Örgü Seti' :
                    isHazirAmigurumi ? ' - Hazır Amigurumi' :
                        product.name)

    return {
        title: title,
        description: description,
        openGraph: {
            images: [ogImage],
        },
    }
}

async function ProductFetchAndDisplay({ slug }: { slug: string }) {
    const product = await getProductBySlug(slug)
    
    // Ürün bulunamadığında 404 sayfasını göster
    if (!product) {
        notFound()
    }
    
    const reviewStats = await getReviewStatsBySlug(slug)

    return (
        <>
            <ProductContainer product={product} reviewStats={reviewStats} />
            <StructuredData product={product}/>
        </>
    )
}

export default function ProductDetail({ params }: { params: { slug: string } }) {

    return (
        <div className="container mx-auto">
            <BaseSuspense>
                <ProductFetchAndDisplay slug={params.slug} />
            </BaseSuspense>
        </div>
    )
}