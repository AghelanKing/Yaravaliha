import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";

function AboutCTA() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-green-700 px-5 py-14 text-center text-white sm:px-12 sm:py-16">
      <div className="absolute -right-10 -top-10 size-48 rounded-full bg-green-500/40 blur-2xl" />
      <div className="absolute -bottom-20 -left-10 size-56 rounded-full bg-yellow-300/20 blur-3xl" />

      <div className="relative">
        <BlurFade direction="down" inView inViewMargin="-40px">
          <Sparkles className="mx-auto mb-5 text-yellow-300" size={36} />
        </BlurFade>

        <TextGenerateEffect
          words="آماده‌ای دنیای یادگیری رو کشف کنی؟"
          classNameWord="text-2xl sm:text-3xl font-black text-white"
        />

        <TextAnimate
          once
          as="p"
          by="word"
          animation="fadeIn"
          delay={0.3}
          className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/80"
        >
          محصولات آموزشی یاراولی‌ها رو ببین و ابزار مناسب برای تمرین و یادگیری رو
          پیدا کن.
        </TextAnimate>

        <BlurFade delay={0.2} direction="up" inView inViewMargin="-40px">
          <Link
            href="/products"
            className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-bold text-green-800 transition hover:-translate-y-1 hover:bg-yellow-100"
          >
            مشاهده محصولات
            <ArrowLeft size={19} />
          </Link>
        </BlurFade>
      </div>
    </section>
  );
}

export default AboutCTA;
