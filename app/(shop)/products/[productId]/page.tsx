import type { Metadata } from "next";
import Product from "@/components/MYUI/products/Product";
import ProductSkeleton from "@/components/MYUI/products/ProductSkeleton";
import { Suspense } from "react";
import { getProduct, getProductImage } from "@/lib/data";
import type { ProductContentData } from "@/lib/difintions";
import { buildOpenGraph } from "@/lib/seo";

export type PageProp = {
  params: Promise<{ productId?: string }>;
  searchParams: Promise<{ page?: string }>;
};

export async function generateMetadata({
  params,
}: PageProp): Promise<Metadata> {
  const { productId } = await params;
  const product = await getProduct(productId);

  if (!product || product.length === 0) {
    return {
      title: "محصول یافت نشد",
      robots: { index: false, follow: false },
    };
  }

  const { id, name, short_description, content, is_active } = product[0];
  const images = await getProductImage(id);
  const primaryImage = images.find((image) => image.is_primary) ?? images[0];

  const productContent = content as ProductContentData | null;
  const rawDescription =
    short_description?.trim() || productContent?.intro?.trim() || name;
  const description =
    rawDescription.length > 160
      ? `${rawDescription.slice(0, 157).trimEnd()}…`
      : rawDescription;

  const url = `/products/${id}`;

  return {
    title: name,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      ...buildOpenGraph(url),
      ...(primaryImage
        ? {
            images: [
              {
                url: primaryImage.image_url,
                alt: primaryImage.alt_text || name,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: is_active
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

export default async function Page({ params, searchParams }: PageProp) {
  return (
    <div className="mt-30 flex flex-col items-center p-7">
      <Suspense fallback={<ProductSkeleton />}>
        <Product params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
