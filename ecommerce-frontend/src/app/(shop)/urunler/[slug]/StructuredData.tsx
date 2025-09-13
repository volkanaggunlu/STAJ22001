import Head from 'next/head'

export default function StructuredData({ product }: { product: any }) {
  // Ürün yoksa structured data döndürme
  if (!product) {
    return null;
  }

  const siteUrl = process.env.NEXT_PUBLIC_NEXT_BASE_URL || 'http://localhost:3000';
  const productUrl = `${siteUrl}/urunler/${product.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.images?.find((image: { isThumbnail: boolean }) => image.isThumbnail) ?
      `${siteUrl}/api/product-images/${product.slug}/${product.images?.find((image: { isThumbnail: boolean }) => image.isThumbnail).filename}` :
      product.images?.map((img: { filename: string }) => `${siteUrl}/api/product-images/${product.slug}/${img.filename}`) || "",
    "description": product.description || '',
    "sku": product._id, // or product.id
    "offers": {
      "@type": "Offer",
      "url": productUrl,
      "priceCurrency": "TRY",
      "price": Number(product.discountedPrice).toFixed(2), // Assuming it's a number
      "availability": "https://schema.org/InStock", // Adjust dynamically
      "itemCondition": "https://schema.org/NewCondition"
    }
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
