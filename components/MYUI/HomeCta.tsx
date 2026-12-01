import Link from "next/link";
import { ArrowLeft, BookHeart } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function HomeCta() {
  return (
    <section dir="rtl" className="pb-18 sm:pb-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground shadow-soft-lg sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-28 left-1/4 -z-10 size-64 rounded-full bg-brand-yellow/20 blur-3xl" />
          <div className="pointer-events-none absolute left-10 top-10 -z-10 size-3 rounded-full bg-brand-yellow" />
          <div className="pointer-events-none absolute bottom-12 right-12 -z-10 size-2 rounded-full bg-brand-cyan" />

          <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-right">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-secondary ring-1 ring-white/15">
                <BookHeart className="size-4" />
                یادگیری شیرین برای بچه‌ها
              </span>
              <h2 className="mt-5 text-2xl font-black leading-[1.7] sm:text-3xl">
                یادگیری می‌تونه شیرین‌تر از همیشه باشه!
              </h2>
              <p className="mt-3 text-primary-foreground/80">
                ابزارهای آموزشی یاراولی‌ها را ببینید و همراه بچه‌ها یاد بگیرید.
              </p>
            </div>

            <Link
              href="/products"
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className:
                  "h-13 shrink-0 gap-2 rounded-full px-7 text-base font-bold shadow-soft",
              })}
            >
              مشاهده همه محصولات
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
