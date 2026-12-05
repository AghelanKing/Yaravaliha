"use client";

import { ReactNode, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const FILTER_KEYS = [
  "category",
  "minPrice",
  "maxPrice",
  "target",
  "available",
  "selected",
] as const;

function MobileFilters({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeCount = FILTER_KEYS.filter((key) => searchParams.get(key)).length;

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    FILTER_KEYS.forEach((key) => params.delete(key));
    params.set("page", "1");

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex w-full items-center gap-2 lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              className="h-11 flex-1 justify-center gap-2 rounded-xl border-primary/25 text-primary"
            />
          }
        >
          <SlidersHorizontal className="size-4" />
          فیلتر محصولات
          {activeCount > 0 && (
            <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
              {activeCount.toLocaleString("fa-IR")}
            </span>
          )}
        </SheetTrigger>

        <SheetContent
          title="فیلتر محصولات"
          bodyClassName="bg-muted"
          footer={
            <div className="flex flex-col gap-2">
              {activeCount > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full py-5"
                  onClick={clearFilters}
                >
                  <RotateCcw className="size-4" />
                  پاک کردن همه فیلترها
                </Button>
              )}

              <Button
                type="button"
                className="w-full py-5"
                onClick={() => setOpen(false)}
              >
                مشاهده محصولات
              </Button>
            </div>
          }
        >
          <div className="flex flex-col gap-3 [&>div:last-child]:mb-0">
            {children}
          </div>
        </SheetContent>
      </Sheet>

      {activeCount > 0 && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11 shrink-0 text-muted-foreground hover:text-primary"
          aria-label="پاک کردن فیلترها"
          onClick={clearFilters}
        >
          <RotateCcw className="size-5" />
        </Button>
      )}
    </div>
  );
}

export default MobileFilters;
