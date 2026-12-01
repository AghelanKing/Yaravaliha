import { ArrowLeft, Headphones, Phone, Store } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { directionsUrl } from "./ContactMap";

const contactCards = [
  {
    icon: Phone,
    iconClass: "bg-green-100 text-green-700",
    title: "تماس تلفنی",
    description: "برای دریافت راهنمایی و پرسیدن سوالات خود با ما تماس بگیرید.",
    href: "tel:09913691898",
    linkLabel: "09913691898",
    linkClass: "text-green-700 hover:text-green-800",
    ltr: true,
  },
  {
    icon: Store,
    iconClass: "bg-orange-100 text-orange-700",
    title: "مراجعه حضوری",
    description:
      "دوست داریم از نزدیک میزبان شما باشیم. موقعیت فروشگاه را می‌توانید روی نقشه مشاهده کنید.",
    href: directionsUrl,
    linkLabel: "مشاهده موقعیت",
    linkClass: "text-orange-700 hover:text-orange-800",
    external: true,
  },
  {
    icon: Headphones,
    iconClass: "bg-violet-100 text-violet-700",
    title: "پشتیبانی و راهنمایی",
    description:
      "برای انتخاب محصولات آموزشی مناسب، می‌توانید با مجموعه تماس بگیرید.",
    href: "tel:09913691898",
    linkLabel: "ارتباط با ما",
    linkClass: "text-violet-700 hover:text-violet-800",
  },
];

function ContactCards() {
  return (
    <section className="grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
      {contactCards.map((card, index) => {
        const Icon = card.icon;

        return (
          <BlurFade
            key={card.title}
            delay={index * 0.12}
            direction="up"
            inView
            inViewMargin="-60px"
            className={
              index === 2 ? "sm:col-span-2 lg:col-span-1" : undefined
            }
          >
            <div className="group h-full rounded-3xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-soft-lg">
              <div
                className={`flex size-14 items-center justify-center rounded-2xl ${card.iconClass} transition duration-300 group-hover:scale-110`}
              >
                <Icon size={27} />
              </div>

              <h2 className="mt-6 text-lg font-black">{card.title}</h2>

              <p className="mt-3 text-sm leading-8 text-muted-foreground">
                {card.description}
              </p>

              <a
                href={card.href}
                {...(card.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                dir={card.ltr ? "ltr" : undefined}
                className={`mt-5 inline-flex items-center gap-2 font-bold transition hover:gap-3 ${card.linkClass}`}
              >
                {card.linkLabel}
                <ArrowLeft size={17} />
              </a>
            </div>
          </BlurFade>
        );
      })}
    </section>
  );
}

export default ContactCards;
