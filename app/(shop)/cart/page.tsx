import type { Metadata } from "next";
import CartItems from "@/components/MYUI/cart/CartItems";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { ShoppingBag } from "lucide-react";
import { Suspense } from "react";
import { PiWarningDiamond } from "react-icons/pi";

export const metadata: Metadata = {
  title: "سبد خرید",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function Page() {
  return (
    <div className="mt-30 flex flex-col items-center">
      <div className="flex relative">
        <ShoppingBag className="bg-sidebar-accent mt-3.5 size-12 text-primary text-5xl p-2 rounded-xl absolute right-1 rotate-15 shadow-sm shadow-primary" />
        <div className="mr-10">
          <h1 className="sr-only">سبد خرید شما</h1>

          <TextGenerateEffect
            classNameWord="text-xl md:text-4xl!"
            words={"سبد خرید شما"}
          />

          <div className="mb-5 flex gap-1.5 justify-center mt-2">
            <span className="h-1.5 w-12 rounded-full bg-primary" />
            <span className="h-1.5 w-4 rounded-full bg-[#facc15]" />
            <span className="h-1.5 w-2 rounded-full bg-[#d946ef]" />
          </div>
        </div>
      </div>

      <div className="mt-6 flex w-[calc(100%-2rem)] items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:w-[95%]">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <PiWarningDiamond className="size-6 text-primary" />
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <h3 className="font-semibold text-foreground">اطلاعیه:</h3>

          <p className="text-sm leading-7 text-muted-foreground">
            مشتریان عزیز ساکن شهر یزد، برای تهیه محصولات لطفاً به‌صورت حضوری یا
            تلفنی با ما در ارتباط باشید. امکان ثبت سفارش آنلاین برای سایر شهرها
            فراهم است.
          </p>

          <div className="flex flex-wrap items-center gap-2 border-t border-primary/15 pt-3">
            <span className="text-sm text-muted-foreground">
              ارتباط با فروشگاه:
            </span>

            <a
              href="tel:09913691898"
              dir="ltr"
              className="font-semibold text-primary transition-colors hover:text-primary/80"
            >
              09913691898
            </a>
          </div>
        </div>
      </div>

      <div className="relative mt-3 flex w-full gap-5 p-4 sm:p-7">
        <Suspense
          fallback={
            <div className="w-full h-35 flex justify-center items-center">
              <LoadingSpinner size="lg" />
            </div>
          }
        >
          <CartItems />
        </Suspense>
      </div>
    </div>
  );
}
