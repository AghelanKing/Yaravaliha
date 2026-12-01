import { Award, GraduationCap, Lightbulb, Puzzle, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BlurFade } from "../ui/blur-fade";

type Benefit = {
  label: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  iconBackground: string;
};

const benefits: Benefit[] = [
  {
    label: "طراحی توسط آموزگار پایه اول",
    description:
      "طراحی محصولات با تکیه بر ۱۳ سال تجربه تدریس در پایه اول ابتدایی و شناخت نیازهای آموزشی دانش‌آموزان.",
    icon: GraduationCap,
    accent: "bg-brand-yellow",
    iconBackground: "bg-brand-yellow/15 text-[oklch(0.58_0.13_85)]",
  },
  {
    label: "کیفیت ساخت بالا",
    description:
      "استفاده از مقوای ضخیم و روکش سلفونی براق برای دوام بیشتر کارت‌ها؛ همچنین امکان نوشتن روی آن‌ها با ماژیک و پاک کردن نوشته‌ها برای استفاده مجدد.",
    icon: Award,
    accent: "bg-brand-orange",
    iconBackground: "bg-brand-orange/15 text-[oklch(0.62_0.17_48)]",
  },
  {
    label: "قیمت اقتصادی",
    description:
      "چاپ محصولات در تیراژ بالا با هدف کاهش هزینه تولید و فراهم کردن امکان تهیه آن‌ها با قیمتی مقرون‌به‌صرفه.",
    icon: Wallet,
    accent: "bg-brand-pink",
    iconBackground: "bg-brand-pink/15 text-[oklch(0.6_0.2_322)]",
  },
  {
    label: "بازی‌ها و فعالیت‌های آموزشی مکمل",
    description:
      "ارائه بازی‌ها و فعالیت‌های مرتبط با کارت‌ها در کانال مجموعه، برای ایجاد تنوع در تمرین و تقویت یادگیری.",
    icon: Puzzle,
    accent: "bg-brand-cyan",
    iconBackground: "bg-brand-cyan/15 text-[oklch(0.6_0.12_211)]",
  },
];

function WhySection() {
  return (
    <section dir="rtl" className="pb-20 sm:pb-24 mt-6">
      <div className="mx-auto max-w-[93%] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
            <Lightbulb className="size-5" />
            دلیل انتخاب یاراولی‌ها
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">
            چرا یاراولی‌ها؟
          </h2>
          <p className="mt-3 text-muted-foreground">
            همراهی با یادگیری بهتر فرزندان شما
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 w-full">
          {benefits.map((benefit, index) => (
            <BenefitCard key={benefit.label} benefit={benefit} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitCard({ benefit, index }: { benefit: Benefit; index: number }) {
  const Icon = benefit.icon;

  return (
    <BlurFade inView delay={index * 0.08} className="h-full">
      <article className="group relative flex h-full min-h-72 flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
        <span
          className={`absolute inset-x-0 top-0 h-1 ${benefit.accent}`}
          aria-hidden="true"
        />
        <div
          className={`grid size-13 place-items-center rounded-2xl ${benefit.iconBackground}`}
        >
          <Icon className="size-6" strokeWidth={1.8} />
        </div>
        <h3 className="mt-6 text-lg font-extrabold leading-7 text-foreground">
          {benefit.label}
        </h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {benefit.description}
        </p>
      </article>
    </BlurFade>
  );
}

export default WhySection;
