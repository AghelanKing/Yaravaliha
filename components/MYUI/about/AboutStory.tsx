import {
  History,
  Layers,
  PencilRuler,
  Rocket,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";

const timelineData: TimelineEntry[] = [
  {
    year: "۱۴۰۱",
    title: "شروع مسیر",
    icon: <Rocket className="size-5" />,
    content: (
      <p className="mt-3 text-sm leading-7 text-gray-600">
        فعالیت یاراولی‌ها با طراحی و تولید دو محصول آموزشی برای پایه اول آغاز
        شد: فلش‌کارت نشانه‌ها و ترکیبات فارسی و فلش‌کارت ریاضی.
      </p>
    ),
  },
  {
    year: "۱۴۰۲",
    title: "بازطراحی و برنامه‌ریزی",
    icon: <PencilRuler className="size-5" />,
    content: (
      <p className="mt-3 text-sm leading-7 text-gray-600">
        محصولات اولیه بازطراحی شدند و برنامه‌ریزی برای تولید ابزارهای آموزشی
        بیشتر و پوشش پایه‌های تحصیلی دیگر آغاز شد.
      </p>
    ),
  },
  {
    year: "۱۴۰۳",
    title: "توسعه محصولات",
    icon: <Layers className="size-5" />,
    content: (
      <p className="mt-3 text-sm leading-7 text-gray-600">
        تولید محصولات جدید برای پایه‌های مختلف شروع شد و تنوع محصولات مجموعه
        افزایش پیدا کرد.
      </p>
    ),
  },
  {
    year: "۱۴۰۴",
    title: "پیشرفت و گسترش",
    icon: <TrendingUp className="size-5" />,
    content: (
      <p className="mt-3 text-sm leading-7 text-gray-600">
        مسیر توسعه جدی‌تر شد و محصولات آموزشی پایه چهارم نیز به مجموعه اضافه
        شدند.
      </p>
    ),
  },
  {
    year: "۱۴۰۵",
    title: "تکمیل مجموعه",
    icon: <Trophy className="size-5" />,
    highlight: true,
    content: (
      <p className="mt-3 text-sm leading-7 text-gray-600">
        مجموعه محصولات کامل‌تر شد و تعداد محصولات به بیش از ۳۰ محصول آموزشی رسید
        که در اختیار دانش‌آموزان، خانواده‌ها و مدارس قرار گرفته‌اند.
      </p>
    ),
  },
];

function AboutStory() {
  return (
    <section className="relative my-8 overflow-hidden rounded-[2.5rem] border border-brand-yellow/40 px-5 py-16 sm:my-10 sm:px-10 sm:py-20 lg:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-bl from-brand-yellow/14 via-background/85 to-brand-pink/9" />
        <div className="absolute -top-24 left-1/4 size-64 rounded-full bg-brand-yellow/20 blur-3xl" />
        <div className="absolute -left-20 top-1/3 size-56 rounded-full bg-brand-yellow/14 blur-3xl" />
        <div className="absolute -bottom-28 -right-20 size-80 rounded-full bg-brand-pink/12 blur-3xl" />
        <div className="absolute -bottom-16 left-1/3 size-52 rounded-full bg-brand-pink/9 blur-3xl" />
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>

      <div className="relative">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <BlurFade direction="up" inView inViewMargin="-60px">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-pink/30 bg-white/75 px-4 py-1.5 text-sm font-bold text-primary shadow-sm backdrop-blur-sm">
              <History size={15} />
              داستان یاراولی‌ها
            </span>
          </BlurFade>

          <TextAnimate
            once
            as="h2"
            by="word"
            animation="blurInUp"
            delay={0.1}
            className="mt-4 text-2xl font-black text-gray-900 sm:text-3xl"
          >
            مسیر رشد ما در چهار سال
          </TextAnimate>

          <TextAnimate
            once
            as="p"
            by="word"
            animation="fadeIn"
            delay={0.2}
            className="mt-5 text-sm leading-8 text-gray-600"
          >
            از نخستین محصولات تا مجموعه‌ای کامل‌تر از ابزارهای آموزشی، هر سال یک
            قدم جلو رفتیم.
          </TextAnimate>
        </div>

        <Timeline data={timelineData} />
      </div>
    </section>
  );
}

export default AboutStory;
