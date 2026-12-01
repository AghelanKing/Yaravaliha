import Product from "@/components/MYUI/products/Product";
import ProductSkeleton from "@/components/MYUI/products/ProductSkeleton";
import { Suspense } from "react";

export type PageProp = {
  params: Promise<{ productId?: string }>;
  searchParams: Promise<{ page?: string }>;
};

export default async function Page({ params, searchParams }: PageProp) {
  return (
    <div className="mt-30 flex flex-col items-center p-7">
      <Suspense fallback={<ProductSkeleton />}>
        <Product params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
