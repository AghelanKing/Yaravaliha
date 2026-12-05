import { BookOpenText } from "lucide-react";
import { BlurFade } from "../ui/blur-fade";
import { TextGenerateEffect } from "../ui/text-generate-effect";
import FlyingButterfly from "./FlyingButterfly";

const WAVE_HEIGHT = "h-10 sm:h-14 md:h-20";

const stats = [
  { value: "4", label: "پایه‌ی تحصیلی", color: "text-primary" },
  { value: "+4", label: "سال تجربه", color: "text-brand-orange" },
  { value: "+30", label: "محصول آموزشی", color: "text-brand-pink" },
];

function AboutMe() {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`block w-full -mb-px fill-muted ${WAVE_HEIGHT}`}
      >
        <path d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,250.7C1248,256,1344,288,1392,304L1440,320L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
      </svg>

      <section
        dir="rtl"
        className="relative isolate overflow-hidden bg-muted py-16 sm:py-20"
      >
        <div className="pointer-events-none absolute -right-24 top-16 -z-10 size-72 rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-16 -z-10 size-72 rounded-full bg-brand-cyan/10 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-bold text-primary shadow-soft">
              <BookOpenText className="size-4" />
              درباره‌ی ما
            </span>

            <TextGenerateEffect
              classNameWord="mt-6 text-3xl! font-extrabold leading-[1.6] text-primary sm:text-4xl!"
              words="یادگیری رو برای بچه‌ها شیرین می‌کنیم"
              duration={0.12}
            />

            <div className="mb-7 mt-4 flex gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-12 rounded-full bg-primary" />
              <span className="h-1.5 w-4 rounded-full bg-brand-yellow" />
              <span className="h-1.5 w-2 rounded-full bg-brand-pink" />
            </div>

            <p className="text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              کار ما از سال 1401 با یک هدف ساده شروع شد: ساخت وسایل کمک‌آموزشی
              برای دانش‌آموزان پایه‌ی اول؛ محصولاتی که بچه‌ها با دست و چشم و
              بازی یاد بگیرن، نه فقط با حفظ کردن.
            </p>

            <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              با استقبال معلم‌ها و خانواده‌ها، مسیرمون رو ادامه دادیم و برای
              پایه‌های دوم، سوم و چهارم هم محصول ساختیم. بعد سراغ نیاز خود
              آموزگاران رفتیم و ابزارهایی طراحی کردیم که تدریس رو راحت‌تر و
              جذاب‌تر می‌کنه. امروز بیش از ۳۰ محصول آموزشی داریم و هنوز هم ساختن
              رو ادامه می‌دیم.
            </p>

            <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">
              {stats.map((stat, index) => (
                <BlurFade
                  key={stat.label}
                  inViewMargin="-10px"
                  inView
                  delay={index * 0.1}
                  className="rounded-2xl border border-border bg-card px-2 py-5 text-center shadow-soft"
                >
                  <div
                    className={`text-2xl font-black sm:text-3xl ${stat.color}`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    {stat.label}
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>

          <div className="order-first md:order-0 md:col-span-5">
            <div className="relative mx-auto flex max-w-sm items-center justify-center overflow-hidden rounded-[2.5rem] px-6 py-3 md:shadow-soft-lg bg-transparent!">
              <div className="hidden md:block pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-brand-yellow/30 blur-2xl" />
              <div className="hidden md:block pointer-events-none absolute -bottom-16 -left-16 size-44 rounded-full bg-brand-pink/25 blur-2xl" />
              <FlyingButterfly />
            </div>
          </div>
        </div>
      </section>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`block w-full -mt-px fill-muted ${WAVE_HEIGHT}`}
      >
        <path d="M0,64L48,85.3C96,107,192,149,288,181.3C384,213,480,235,576,234.7C672,235,768,213,864,181.3C960,149,1056,107,1152,112C1248,117,1344,171,1392,197.3L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" />
      </svg>
    </>
  );
}

export default AboutMe;
