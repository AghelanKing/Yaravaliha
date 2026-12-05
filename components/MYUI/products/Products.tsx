import { getProductImages, getProducts, ProductsCount } from "@/lib/data";
import { Product } from "@/lib/difintions";
import { formatToman, PRODUCTS_PER_PAGE } from "@/lib/utils";
import { ChevronLeft, PackageOpen, SearchX } from "lucide-react";
import Image from "next/image";
import Pagination from "./Pagination";
import { Suspense } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import Link from "next/link";
import NoData from "@/components/MYUI/NoData";

type ProductsProps = {
  page: number;
  category: string;
  minPrice: number;
  maxPrice: number;
  target: string | null;
  available: string | null;
  selected: string | null;
  query: string;
};

async function Products({
  page,
  category,
  minPrice,
  maxPrice,
  target,
  available,
  selected,
  query,
}: ProductsProps) {
  const [products, productsCount] = await Promise.all([
    getProducts(
      page,
      category,
      minPrice,
      maxPrice,
      target,
      available,
      selected,
      query,
    ),
    ProductsCount(
      category,
      minPrice,
      maxPrice,
      target,
      available,
      selected,
      query,
    ),
  ]);

  const totalPages = Math.ceil(productsCount / PRODUCTS_PER_PAGE);

  return (
    <div className="flex w-full min-w-0 flex-col gap-y-5 lg:w-[80%]">
      {query && (
        <div className="rounded-xl border border-border bg-card px-5 py-4">
          <p className="text-sm text-muted-foreground">
            نتایج جست‌وجو برای:
            <span className="mr-2 font-bold text-foreground">«{query}»</span>
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            {productsCount.toLocaleString("fa-IR")} محصول پیدا شد.
          </p>
        </div>
      )}

      {products.length > 0 ? (
        <>
          <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <Suspense>
              <Pagination totalPage={totalPages} />
            </Suspense>
          )}
        </>
      ) : (
        <NoData
          Icon={SearchX}
          title={query ? "محصولی پیدا نشد!" : "هنوز محصولی وجود ندارد"}
          message={
            query
              ? `متأسفانه محصولی با عبارت «${query}» پیدا نکردیم. عبارت دیگری را امتحان کنید.`
              : "در حال حاضر محصولی برای نمایش وجود ندارد."
          }
          className="h-80! rounded-2xl border border-dashed border-border bg-card p-8 text-center"
        >
          {query && (
            <Link
              href="/products"
              className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
            >
              مشاهده همه محصولات
            </Link>
          )}
        </NoData>
      )}
    </div>
  );
}

async function ProductCard({ product }: { product: Product }) {
  const image = await getProductImages(product.id);
  const isOutOfStock = product.stock_quantity === 0;

  return (
    <BlurFade inView className="h-full">
      <Link
        href={`/products/${product.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-soft-lg"
      >
        <div className="relative flex h-64 w-full items-center justify-center overflow-hidden py-3">
          {image?.image_url ? (
            <Image
              src={image.image_url}
              alt={image.alt_text || "تصویر محصول"}
              width={600}
              height={600}
              className={`h-auto max-h-full w-auto max-w-full rounded-xl object-contain transition duration-500 group-hover:scale-105 ${
                isOutOfStock ? "grayscale" : ""
              }`}
            />
          ) : (
            <PackageOpen className="size-12 text-primary/50" />
          )}

          {isOutOfStock && (
            <span className="absolute right-3 top-3 rounded-full bg-destructive px-3 py-1 text-xs font-bold text-white">
              ناموجود
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className="flex flex-wrap items-center gap-2">
            {product.category && (
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {product.category}
              </span>
            )}

            {product.target_audience && product.target_audience !== "هردو" && (
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {product.target_audience}
              </span>
            )}
          </div>

          <h3
            className={`mt-3 min-h-16 line-clamp-2 text-lg font-bold leading-8 ${
              isOutOfStock ? "text-muted-foreground" : "text-foreground"
            }`}
          >
            {product.name}
          </h3>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span
              className={`whitespace-nowrap text-lg font-extrabold ${
                isOutOfStock ? "text-muted-foreground" : "text-primary"
              }`}
            >
              {isOutOfStock ? "ناموجود" : formatToman(product.price)}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
              مشاهده
              <ChevronLeft className="size-4 transition group-hover:-translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </BlurFade>
  );
}

export default Products;
