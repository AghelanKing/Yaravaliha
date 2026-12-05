import type { Metadata } from "next";
import AsideSection from "@/components/MYUI/products/AsideSection";
import FilterPanel from "@/components/MYUI/products/FilterPanel";
import MobileFilters from "@/components/MYUI/products/MobileFilters";
import Products from "@/components/MYUI/products/Products";
import ProductsSelecton from "@/components/MYUI/ProductsSelecton";
import { TextAnimate } from "@/components/ui/text-animate";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { buildOpenGraph } from "@/lib/seo";
import { Suspense } from "react";
import { AiOutlineProduct } from "react-icons/ai";

type PageProps = {
  searchParams: Promise<{
    page?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    target?: string;
    available?: string;
    selected?: string;
    q?: string;
  }>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const isSearch = Boolean(q?.trim());

  return {
    title: "محصولات آموزشی",
    description:
      "خرید فلش‌کارت آموزشی، بازی‌های یادگیری و ابزارهای کمک‌درسی پایه‌های اول تا چهارم دبستان؛ مشاهده و فیلتر محصولات آموزشی یاراولی‌ها بر اساس دسته‌بندی و قیمت.",
    alternates: {
      canonical: "/products",
    },
    openGraph: buildOpenGraph("/products"),
    robots: isSearch
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export default async function Page({ searchParams }: PageProps) {
  return (
    <div className="mt-30 flex flex-col items-center">
      <div className="relative flex text-center max-lg:w-full max-lg:px-4">
        <AiOutlineProduct className="absolute right-15 -top-1 md:top-0  md:right-26 mt-3.5 rotate-15 rounded-xl bg-sidebar-accent p-2 text-5xl text-primary shadow-sm shadow-primary" />

        <div className="mr-10 max-lg:mr-0 max-lg:w-full max-lg:text-center">
          <h1 className="sr-only">محصولات آموزشی یاراولی‌ها</h1>

          <TextGenerateEffect
            classNameWord="text-xl md:text-4xl!"
            words="محصولات آموزشی یاراولی‌ها"
          />

          <div className="mb-5 mt-2 flex justify-center gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-primary" />
            <span className="h-1.5 w-4 rounded-full bg-[#facc15]" />
            <span className="h-1.5 w-2 rounded-full bg-[#d946ef]" />
          </div>

          <TextAnimate
            startOnView
            once
            className="mx-auto w-150 max-lg:w-full text-sm text-gray-400"
          >
            با مجموعه‌ای از ابزارها و محصولات کمک‌آموزشی یاراولی‌ها، یادگیری رو
            برای بچه‌ها ساده‌تر، جذاب‌تر و لذت‌بخش‌تر کنیم. محصولات ما برای
            پایه‌های اول تا چهارم طراحی شدن تا آموزش و تمرین، رنگ‌وبوی بازی و
            سرگرمی بگیره.
          </TextAnimate>
        </div>
      </div>

      <div className="relative mt-6 flex w-full flex-col gap-5 p-4 sm:p-5 lg:flex-row lg:p-7">
        <AsideSection />

        <MobileFilters>
          <FilterPanel />
        </MobileFilters>

        <Suspense fallback={<ProductsSelecton />}>
          <ProductsWithFilter searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function ProductsWithFilter({
  searchParams,
}: {
  searchParams: PageProps["searchParams"];
}) {
  const { page, category, minPrice, maxPrice, target, available, selected, q } =
    await searchParams;

  const currentPage = Number(page) || 1;
  const currentCategory = category || "all";

  const minPriceNumber = Number(minPrice) || 0;
  const maxPriceNumber = Number(maxPrice) || 2000000;

  const currentTarget = target || null;
  const currentAvailable = available || null;
  const currentSelected = selected || null;

  const query = q?.trim() || "";

  return (
    <Products
      page={currentPage}
      category={currentCategory}
      minPrice={minPriceNumber}
      maxPrice={maxPriceNumber}
      target={currentTarget}
      available={currentAvailable}
      selected={currentSelected}
      query={query}
    />
  );
}
