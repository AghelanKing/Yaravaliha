"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  Clock,
  Headset,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { SocialEitaColor, SocialEitaMono } from "@persianlabs/icons/react";

const quickLinks = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/products", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/cart", label: "سبد خرید" },
];

const grades = [
  {
    href: "/products?category=%D9%BE%D8%A7%DB%8C%D9%87%20%D8%A7%D9%88%D9%84",
    label: "پایه اول",
  },
  {
    href: "/products?category=%D9%BE%D8%A7%DB%8C%D9%87%20%D8%AF%D9%88%D9%85",
    label: "پایه دوم",
  },
  {
    href: "/products?category=%D9%BE%D8%A7%DB%8C%D9%87%20%D8%B3%D9%88%D9%85",
    label: "پایه سوم",
  },
  {
    href: "/products?category=%D9%BE%D8%A7%DB%8C%D9%87%20%DA%86%D9%87%D8%A7%D8%B1%D9%85",
    label: "پایه چهارم",
  },
];

const highlights = [
  { icon: Truck, title: "ارسال سراسری", desc: "ارسال به تمام ایران" },
  { icon: ShieldCheck, title: "کیفیت تضمینی", desc: "چاپ با کاغذ گلاسه" },
  { icon: Headset, title: "پشتیبانی آموزشی", desc: "همراهی معلم‌ها" },
];

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="relative isolate overflow-hidden bg-primary text-primary-foreground"
    >
      <div className="flex h-1.5 w-full">
        <span className="flex-1 bg-brand-yellow" />
        <span className="flex-1 bg-brand-orange" />
        <span className="flex-1 bg-brand-pink" />
        <span className="flex-1 bg-brand-cyan" />
        <span className="flex-1 bg-brand-yellow" />
      </div>

      <div className="pointer-events-none absolute -left-24 top-24 -z-10 size-80 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 -z-10 size-72 rounded-full bg-brand-yellow/15 blur-3xl" />

      {/* بنر دعوت به تماس */}
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-l from-[#2f7d5b] via-primary to-[#276a4c] p-6 ring-1 ring-white/15 md:p-8">
          <div className="pointer-events-none absolute -left-12 -top-16 size-44 rounded-full bg-brand-yellow/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-20 size-44 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-secondary ring-1 ring-white/15">
                <Headset className="size-3.5" />
                پشتیبانی آموزشی
              </span>

              <h2 className="mt-3 text-xl font-extrabold text-primary-foreground md:text-2xl">
                برای انتخاب محصول مناسب کلاس، راهنمایی می‌خواهید؟
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-7 text-primary-foreground/80">
                معلم‌های یاراولی‌ها برای انتخاب محصول متناسب با پایه‌ی تحصیلی و
                بودجه‌ی شما راهنمایی می‌کنند.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="tel:09913691898"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-bold text-secondary-foreground shadow-soft transition hover:-translate-y-0.5"
              >
                <Phone className="size-4" />
                <span dir="ltr">0991 369 1898</span>
              </a>
              <a
                href="https://eitaa.com/@Askarzadeh_yaravaliha"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-primary-foreground ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                <Send className="size-4" />
                ادمین ایتا
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ستون‌ها */}
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white p-2 shadow-soft">
              <Image
                src="/logo.png"
                alt="لوگوی یاراولی‌ها"
                width={64}
                height={44}
                priority
              />
            </div>
            <div>
              <p className="text-xl font-extrabold">یاراولی‌ها</p>
              <p className="text-xs text-primary-foreground/70">
                یادگیری شیرین برای بچه‌ها
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/85">
            تولید محصولات کمک‌آموزشی برای پایه‌ی اول تا چهارم ابتدایی؛ یادگیری
            شیرین برای بچه‌ها، تدریس راحت برای معلم‌ها.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3 md:grid-cols-1">
            {highlights.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/10 transition hover:bg-white/15"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                  <item.icon className="size-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold">{item.title}</span>
                  <span className="block text-xs text-primary-foreground/70">
                    {item.desc}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* دسترسی سریع */}
        <div className="md:col-span-2">
          <h3 className="mb-5 text-base font-bold text-secondary">
            دسترسی سریع
          </h3>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-primary-foreground/85 transition hover:text-secondary"
                >
                  <span className="h-px w-0 bg-secondary transition-all duration-300 group-hover:w-3" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* پایه‌ها */}
        <div className="md:col-span-2">
          <h3 className="mb-5 text-base font-bold text-secondary">
            محصولات پایه
          </h3>
          <ul className="space-y-3 text-sm">
            {grades.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-primary-foreground/85 transition hover:text-secondary"
                >
                  <span className="h-px w-0 bg-secondary transition-all duration-300 group-hover:w-3" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* تماس */}
        <div id="contact" className="md:col-span-4">
          <h3 className="mb-5 text-base font-bold text-secondary">
            تماس با ما
          </h3>

          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-secondary">
                <MapPin className="size-4" />
              </span>
              <span className="text-primary-foreground/85">
                استان یزد، یزد، بلوار شهید نواب صفوی، کوچه قدس
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-secondary">
                <Phone className="size-4" />
              </span>
              <a
                href="tel:09913691898"
                dir="ltr"
                className="text-primary-foreground/85 transition hover:text-secondary"
              >
                0991 369 1898
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-secondary">
                <SocialEitaMono className="size-4" />
              </span>
              <span dir="ltr" className="text-primary-foreground/85">
                @Askarzadeh_yaravaliha
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-secondary">
                <Clock className="size-4" />
              </span>
              <span className="text-primary-foreground/85">
                پاسخ‌گویی: هرروز ساعت 18 الی 21
              </span>
            </li>
          </ul>

          <a
            href="https://eitaa.com/askarzade_yaravali"
            target="_blank"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 text-sm font-bold ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-white/25"
          >
            <SocialEitaColor className="size-5" />
            عضویت در کانال ایتا
          </a>
        </div>
      </div>

      {/* کپی‌رایت */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-primary-foreground/70 md:flex-row">
          <p>© ۱۴۰5 تمامی حقوق برای یاراولی‌ها محفوظ است.</p>

          <p>
            ساخته شده توسط{" "}
            <a
              href="https://aghelan.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-secondary transition hover:text-brand-yellow"
            >
              AghelanCode
            </a>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:bg-white/20"
          >
            <ArrowUp className="size-4" />
            بازگشت به بالا
          </button>
        </div>
      </div>
    </footer>
  );
}
