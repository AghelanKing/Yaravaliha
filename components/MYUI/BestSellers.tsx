"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import { buttonVariants } from "@/components/ui/button";
import ProductSlide, { type Product } from "./ProductSlide";
import { formatToman } from "@/lib/utils";

const products: Product[] = [
  {
    title: "فلش‌کارت نشانه‌ها و ترکیبات فارسی",
    price: 470000,
    color: "bg-[#a2cf01]/50",
    href: "/products/2e242863-5b23-422c-b9c4-7cede89c7a6b",
    box: { src: "/products/box-1.webp", ratio: 700 / 613 },
    cards: [
      {
        src: "/products/p1-a.webp",
        w: 64,
        ratio: 338 / 420,
        side: "left",
        rotate: -16,
        show: 52,
        y: -20,
      },
      {
        src: "/products/p1-b.webp",
        w: 64,
        ratio: 256 / 320,
        side: "right",
        rotate: 15,
        show: 52,
        y: -20,
      },
      {
        src: "/products/p1-c.webp",
        w: 58,
        ratio: 335 / 420,
        side: "left",
        rotate: -6,
        show: 38,
        y: 26,
      },
    ],
  },
  {
    title: "فلش‌کارت اعداد ریاضی",
    price: 158000,
    color: "bg-[#f3c002]/50",
    href: "/products/68792e13-25df-4b7f-8f43-85da52afbc4f",
    box: { src: "/products/box-2.webp", ratio: 700 / 562 },
    cards: [
      {
        src: "/products/p2-a.webp",
        w: 60,
        ratio: 344 / 420,
        side: "left",
        rotate: -16,
        show: 52,
        y: -22,
      },
      {
        src: "/products/p2-b.webp",
        w: 60,
        ratio: 334 / 420,
        side: "right",
        rotate: 15,
        show: 52,
        y: -22,
      },
      {
        src: "/products/p2-c.webp",
        w: 56,
        ratio: 336 / 420,
        side: "right",
        rotate: 6,
        show: 38,
        y: 28,
      },
    ],
  },
  {
    title: "مکعب کوئیزنر پایه دوم",
    price: 110000,
    color: "bg-[#ef9c50]/50",
    href: "/products/a52d0b9f-ef0d-421d-90bf-e36a2e01ef1a",
    box: { src: "/products/box-3.webp", ratio: 645 / 700 },
    cards: [
      {
        src: "/products/p3-a.webp",
        w: 68,
        ratio: 420 / 407,
        side: "left",
        rotate: -13,
        show: 50,
        y: -14,
      },
      {
        src: "/products/p3-b.webp",
        w: 20,
        ratio: 90 / 420,
        side: "right",
        rotate: 11,
        show: 38,
        y: -12,
      },
    ],
  },
  {
    title: "مکعب کوئیزنر پایه چهارم",
    price: 250000,
    color: "bg-[#06afe3]/50",
    href: "/products/1b0ece18-7de8-4860-a02e-06597e97bb5f",
    box: { src: "/products/box-4.webp", ratio: 637 / 683 },
    cards: [
      {
        src: "/products/p4-a.webp",
        w: 66,
        ratio: 408 / 420,
        side: "left",
        rotate: -13,
        show: 50,
        y: -14,
      },
      {
        src: "/products/p4-b.webp",
        w: 66,
        ratio: 420 / 414,
        side: "right",
        rotate: 12,
        show: 50,
        y: -14,
      },
    ],
  },
];

export default function BestSellers() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setIsInView(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    api.on("reInit", onSelect);
    onSelect();

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <section dir="rtl" className="overflow-hidden py-18 sm:py-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
            <Sparkles className="size-5" />
            انتخاب خانواده‌ها
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">
            محصولات محبوب
          </h2>

          <p className="mt-3 text-muted-foreground">
            محبوب‌ترین ابزارهای یادگیری بین خانواده‌ها
          </p>
        </div>

        {/* Products carousel */}
        <Carousel
          ref={carouselRef}
          setApi={setApi}
          opts={{ direction: "rtl", loop: true }}
          className="mx-auto mt-10 w-full max-w-5xl min-w-0 px-1 sm:px-5"
          aria-label="محصولات محبوب"
        >
          <CarouselContent>
            {products.map((product, index) => (
              <CarouselItem key={product.title} className="min-w-0">
                <article className="grid w-full min-w-0 grid-cols-1 overflow-hidden rounded-[2rem] border border-border bg-card md:min-h-107.5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
                  {/* Product visual */}
                  <div className="relative flex min-w-0 min-h-82.5 items-center justify-center overflow-hidden bg-muted/65 px-2 py-5 sm:px-5 md:min-h-full">
                    <div
                      className={`pointer-events-none absolute top-1/2 left-1/2 -translate-1/2 size-100 rounded-full ${product.color} blur-xl`}
                    />
                    <ProductSlide
                      product={product}
                      active={isInView && current === index}
                    />
                  </div>

                  {/* Product details */}
                  <div className="flex min-w-0 flex-col items-center justify-center px-5 py-7 text-center md:items-start md:px-6 md:py-8 md:text-right lg:px-8">
                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-primary">
                      محصول آموزشی
                    </span>

                    <h3 className="mt-4 max-w-md text-xl font-black leading-[1.8] text-foreground sm:text-2xl">
                      {product.title}
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-sm text-muted-foreground">
                        قیمت
                      </span>

                      <span className="text-xl font-extrabold text-primary sm:text-2xl">
                        {formatToman(product.price)}
                      </span>
                    </div>

                    <Link
                      href={product.href}
                      className={buttonVariants({
                        size: "lg",
                        className:
                          "mt-6 h-11 w-full gap-2 rounded-full px-5 text-sm shadow-soft sm:w-auto",
                      })}
                    >
                      مشاهده محصول
                      <ArrowLeft className="size-4" />
                    </Link>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious
            aria-label="محصول قبلی"
            className="right-1! z-20 size-10 rotate-180! border-border bg-card text-primary shadow-soft hover:bg-primary hover:text-primary-foreground sm:-right-5 sm:size-11"
          />

          <CarouselNext
            aria-label="محصول بعدی"
            className="left-1! right-auto z-20 size-10 rotate-180! border-border bg-card text-primary shadow-soft hover:bg-primary hover:text-primary-foreground sm:-left-5 sm:size-11"
          />
        </Carousel>

        {/* Carousel indicators */}
        <div
          className="mt-7 flex justify-center gap-2"
          aria-label="انتخاب محصول"
        >
          {products.map((product, index) => (
            <button
              key={product.title}
              type="button"
              aria-label={`رفتن به ${product.title}`}
              aria-current={current === index ? "true" : undefined}
              onClick={() => api?.scrollTo(index)}
              className={`h-2.5 rounded-full transition-all ${
                current === index
                  ? "w-8 bg-primary"
                  : "w-2.5 bg-primary/25 hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
