import Link from "next/link";
import { ArrowLeft, BookOpenText } from "lucide-react";
import { buttonVariants } from "../ui/button";
import { SquigglyText } from "../ui/squiggly-text";
import { TextGenerateEffect } from "../ui/text-generate-effect";
import FlashcardBox from "./FlashcardBox";

function HeroSection() {
  return (
    <section dir="rtl" className="relative isolate overflow-hidden bg-muted/45">
      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-brand-yellow/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 size-96 rounded-full bg-brand-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--color-primary)_0.7px,transparent_0.7px)] bg-size-[24px_24px] opacity-[0.035]" />

      <div className="mx-auto grid min-h-165 max-w-6xl items-center gap-6 px-5 py-14 md:py-18 lg:grid-cols-[0.95fr_1.05fr] lg:gap-2">
        <div className="relative z-10 max-w-xl pb-4 lg:pb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/85 px-4 py-2 text-sm font-bold text-primary shadow-soft">
            <BookOpenText className="size-4" />
            محصولات کمک آموزشی
          </span>

          <h1 className="mt-6 text-5xl font-black tracking-tight text-primary sm:text-6xl lg:text-7xl">
            <SquigglyText className="text-5xl! sm:text-6xl! lg:text-7xl!">
              یاراولی‌ها
            </SquigglyText>
          </h1>

          <TextGenerateEffect
            classNameWord="mt-6 text-xl! font-extrabold text-foreground sm:text-2xl!"
            words="یاراولی‌ها؛ یادگیری شیرین، آینده‌ای درخشان!"
            duration={0.25}
          />

          <TextGenerateEffect
            classNameWord="mt-5 max-w-lg text-base! font-medium leading-8 text-muted-foreground sm:text-lg!"
            duration={0.15}
            words="با ابزارهای آموزشی جذاب، یادگیری را به تجربه‌ای لذت‌بخش برای فرزندتان تبدیل کنید."
          />

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className={buttonVariants({
                size: "lg",
                className: "h-13 gap-2 rounded-full px-7 text-base shadow-soft",
              })}
            >
              گشتن در محصولات ما
              <ArrowLeft className="size-4" />
            </Link>
            <Link
              href="/about"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "h-13 rounded-full border-primary/20 bg-background/80 px-7 text-base text-primary hover:bg-background",
              })}
            >
              درباره ما
            </Link>
          </div>
        </div>

        <div className="relative flex min-h-107.5 items-center justify-center sm:min-h-135 lg:min-h-155">
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10 bg-background/45" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/15" />
          <span className="pointer-events-none absolute right-[8%] top-[18%] size-3 rounded-full bg-brand-pink/70" />
          <span className="pointer-events-none absolute bottom-[18%] left-[10%] size-4 rounded-full bg-brand-yellow" />
          <span className="pointer-events-none absolute right-[15%] top-[52%] size-2 rounded-full bg-brand-cyan" />
          <FlashcardBox />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
