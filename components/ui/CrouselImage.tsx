"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "cn";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

interface ImageData {
  title: string;
  url: string;
}

interface ImageGalleryProps {
  images: ImageData[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => setActiveIndex(api.selectedScrollSnap());

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  if (images.length === 0) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-border bg-muted/50">
        <span className="px-4 text-center text-sm text-muted-foreground">
          تصویری برای این محصول ثبت نشده است.
        </span>
      </div>
    );
  }

  const hasMultipleImages = images.length > 1;

  return (
    <div className="w-full">
      <Carousel
        setApi={setApi}
        opts={{ direction: "rtl", loop: hasMultipleImages }}
        className="w-full"
        aria-label="گالری تصاویر محصول"
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={`${image.url}-${index}`}>
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted/50">
                <Image
                  src={image.url}
                  alt={image.title}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-contain sm:p-3 rounded-2xl!"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {hasMultipleImages && (
          <>
            <CarouselPrevious
              aria-label="تصویر قبلی"
              className="right-3! left-auto! size-9 rotate-180! rounded-full border-border bg-background/90 text-primary shadow-soft backdrop-blur-sm hover:bg-primary hover:text-primary-foreground sm:size-10"
            />
            <CarouselNext
              aria-label="تصویر بعدی"
              className="left-3! right-auto! size-9 rotate-180! rounded-full border-border bg-background/90 text-primary shadow-soft backdrop-blur-sm hover:bg-primary hover:text-primary-foreground sm:size-10"
            />
          </>
        )}
      </Carousel>

      {hasMultipleImages && (
        <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`نمایش تصویر ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={cn(
                "relative size-16 shrink-0 overflow-hidden rounded-lg border-2 bg-muted/50 transition",
                activeIndex === index
                  ? "border-primary opacity-100 ring-2 ring-primary/25"
                  : "border-border opacity-70 hover:opacity-100",
              )}
            >
              <Image
                src={image.url}
                alt={image.title}
                fill
                sizes="64px"
                className="object-contain p-1"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
