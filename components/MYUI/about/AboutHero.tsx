import Link from "next/link";
import { ArrowLeft, BookOpen, Heart, Sparkles, Star } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { SquigglyText } from "@/components/ui/squiggly-text";

function AboutHero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-[#FFF7DF] px-5 py-14 sm:px-12 sm:py-16 lg:py-24">
      <div className="absolute -right-12 -top-12 size-48 rounded-full bg-yellow-300/50 blur-2xl" />
      <div className="absolute -bottom-20 -left-10 size-64 rounded-full bg-pink-300/40 blur-3xl" />

      <div className="relative grid min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <BlurFade delay={0.05} direction="down">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-700 shadow-sm">
              <Sparkles size={16} />
              به دنیای یاراولی‌ها خوش اومدی!
            </span>
          </BlurFade>

          <BlurFade delay={0.15} direction="up">
            <h1 className="mt-7 text-3xl font-black leading-[1.7] text-gray-900 sm:text-4xl md:text-5xl">
              یادگیری می‌تونه
              <span className="relative mx-2 inline-block text-green-700">
                <SquigglyText scale={[4, 6]} stepDuration={90}>
                  شیرین
                </SquigglyText>
                <span className="absolute -bottom-1 right-0 z-0 h-3 w-full -rotate-2 rounded-full bg-yellow-300/70" />
              </span>
              و سرگرم‌کننده باشه!
            </h1>
          </BlurFade>

          <TextAnimate
            once
            as="p"
            by="word"
            animation="blurIn"
            duration={0.5}
            delay={0.2}
            className="mt-6 max-w-xl text-sm leading-9 text-gray-600 sm:text-base"
          >
            ما در یاراولی‌ها تلاش می‌کنیم با ابزارهای آموزشی خلاقانه، مسیر
            یادگیری رو برای دانش‌آموزان دبستانی جذاب‌تر و ساده‌تر کنیم.
          </TextAnimate>

          <BlurFade delay={0.3} direction="up">
            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-green-700 px-7 py-4 font-bold text-white shadow-lg shadow-green-700/20 transition hover:-translate-y-1 hover:bg-green-800"
            >
              بریم سراغ محصولات
              <ArrowLeft size={19} />
            </Link>
          </BlurFade>
        </div>

        <div className="relative mx-auto flex w-full min-w-0 max-w-md items-center justify-center">
          <div className="absolute size-56 rounded-full bg-yellow-300 sm:size-80" />

          <div className="relative grid w-full min-w-0 grid-cols-2 gap-4">
            <BlurFade
              delay={0.15}
              direction="right"
              className="mt-8 min-w-0 rotate-[-8deg] rounded-3xl bg-white p-4 shadow-xl sm:p-5"
            >
              <div className="flex size-14 items-center justify-center rounded-2xl bg-pink-100 text-pink-600">
                <Heart size={30} />
              </div>
              <p className="mt-4 font-black text-gray-800">
                با علاقه یاد بگیر!
              </p>
            </BlurFade>

            <BlurFade
              delay={0.3}
              direction="left"
              className="min-w-0 rotate-[7deg] rounded-3xl bg-green-700 p-4 text-white shadow-xl sm:p-5"
            >
              <div className="flex size-14 items-center justify-center rounded-2xl bg-white/20">
                <BookOpen size={30} />
              </div>
              <p className="mt-4 font-black">تمرین کن و پیشرفت کن!</p>
            </BlurFade>

            <BlurFade
              delay={0.45}
              direction="up"
              className="col-span-2 mx-auto min-w-0 w-3/4 -rotate-3 rounded-3xl bg-orange-400 p-5 text-center text-white shadow-xl"
            >
              <Sparkles className="mx-auto" size={30} />
              <p className="mt-2 font-black">دنیای رنگی یادگیری</p>
            </BlurFade>
          </div>

          <Star
            className="absolute -right-3 top-2 fill-orange-400 text-orange-400"
            size={38}
          />
          <Sparkles
            className="absolute -bottom-5 -left-3 text-pink-500"
            size={35}
          />
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
