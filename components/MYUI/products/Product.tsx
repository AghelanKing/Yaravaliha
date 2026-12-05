import { ImageGallery } from "@/components/ui/CrouselImage";
import { getCartItems, getProduct, getProductImage } from "@/lib/data";
import { notFound } from "next/navigation";
import { ProductContent } from "./ProductContent";
import { ProductContentData } from "@/lib/difintions";
import { PageProp } from "@/app/(shop)/products/[productId]/page";
import PurchaseCard from "./PurchaseCard";
import PurchaseBar from "./PurchaseBar";
import ProductReviews from "./ProductReviews";
import { connection } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const spanClassName = "text-sm font-medium text-muted-foreground";

async function Product({ params, searchParams }: PageProp) {
  await connection();

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { productId } = await params;
  const { page: pageParam } = await searchParams;

  const parsedPage = Number(pageParam);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const product = await getProduct(productId);
  const images = await getProductImage(productId);
  const cartItems = await getCartItems();

  if (!product || product.length === 0) {
    notFound();
  }

  const {
    id,
    category,
    is_featured,
    name,
    content,
    price,
    short_description,
    stock_quantity,
    target_audience,
  } = product[0];

  const isAddToCart = cartItems.some((item) => item.product?.id === productId);
  const defultQuantity = cartItems.find(
    (item) => item.product?.id === productId,
  )?.quantity;

  // قیمت در دیتابیس تومان ذخیره شده؛ Schema.org به واحد IRR (ریال) نیاز دارد.
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    ...(short_description ? { description: short_description } : {}),
    image: images.map((image) => image.image_url),
    url: `${SITE_URL}/products/${id}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${id}`,
      price: price * 10,
      priceCurrency: "IRR",
      availability:
        stock_quantity > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <section className="relative flex w-full flex-col items-center pb-24 xl:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="grid w-[93%] grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1fr)_370px]">
        <div className="flex min-w-0 flex-col items-start gap-3 lg:flex-row lg:items-start lg:gap-10 xl:col-start-1 xl:row-start-1">
          <div className="flex w-full justify-center lg:w-[40%] lg:justify-start">
            <div className="w-full max-w-105">
              <ImageGallery
                images={images.map((image) => ({
                  title: image.alt_text || name,
                  url: image.image_url,
                }))}
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <h1 className="text-2xl font-bold leading-relaxed text-foreground sm:text-3xl">
              {name}
            </h1>

            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {short_description}
            </p>

            <div className="my-6 h-px bg-border" />

            <div className="h-fit space-y-2.5 rounded-2xl border border-border bg-muted/30 p-3">
              <div className="flex items-center justify-between gap-4 rounded-xl px-3 py-2.5">
                <span className={spanClassName}>دسته‌بندی:</span>

                <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {category}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl px-3 py-2.5">
                <span className={spanClassName}>مخاطب محصول:</span>

                <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {target_audience}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl px-3 py-2.5">
                <span className={spanClassName}>محصول منتخب:</span>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-sm font-medium ${
                    is_featured
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {is_featured ? "بله" : "خیر"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <aside className="mt-20 hidden w-full max-w-92.5 self-start xl:col-start-2 xl:row-span-2 xl:sticky xl:top-24 xl:block xl:justify-self-end">
          <PurchaseCard
            userId={user?.id}
            stock_quantity={stock_quantity}
            price={price}
            productId={id}
            isAddToCart={isAddToCart}
            defultQuantity={defultQuantity}
          />
        </aside>

        <div className="min-w-0 [&>section]:w-full xl:col-start-1 xl:row-start-2">
          <ProductContent content={content as ProductContentData | null} />

          <ProductReviews productId={id} productName={name} page={page} />
        </div>
      </div>

      <PurchaseBar
        userId={user?.id}
        stock_quantity={stock_quantity}
        price={price}
        productId={id}
        isAddToCart={isAddToCart}
        defultQuantity={defultQuantity}
      />
    </section>
  );
}

export default Product;
