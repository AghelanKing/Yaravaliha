import { Skeleton } from "@heroui/react/skeleton";
import { PRODUCTS_PER_PAGE } from "@/lib/utils";

function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex h-64 w-full items-center justify-center overflow-hidden py-3">
        <Skeleton
          animationType="none"
          className="h-full w-4/5 animate-pulse rounded-xl bg-muted"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton
            animationType="none"
            className="h-7 w-16 animate-pulse rounded-full bg-muted"
          />
          <Skeleton
            animationType="none"
            className="h-7 w-20 animate-pulse rounded-full bg-muted"
          />
        </div>

        <div className="mt-3 flex min-h-16 flex-col gap-2">
          <Skeleton
            animationType="none"
            className="h-5 w-full animate-pulse rounded-md bg-muted"
          />
          <Skeleton
            animationType="none"
            className="h-5 w-3/4 animate-pulse rounded-md bg-muted"
          />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Skeleton
            animationType="none"
            className="h-6 w-24 animate-pulse rounded-md bg-muted"
          />
          <Skeleton
            animationType="none"
            className="h-9 w-24 animate-pulse rounded-full bg-muted"
          />
        </div>
      </div>
    </div>
  );
}

function ProductsSelecton() {
  return (
    <div
      className="w-full lg:w-[80%]"
      role="status"
      aria-label="در حال بارگذاری محصولات"
    >
      <span className="sr-only">در حال بارگذاری محصولات...</span>

      <div
        aria-hidden="true"
        className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3"
      >
        {Array.from({ length: PRODUCTS_PER_PAGE }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export default ProductsSelecton;
