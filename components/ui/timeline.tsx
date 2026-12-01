"use client";

import { motion, useScroll, useTransform } from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "cn";

export interface TimelineEntry {
  year: string;
  title: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
  highlight?: boolean;
}

export function Timeline({ data }: { data: TimelineEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastDotRef = useRef<HTMLDivElement>(null);
  const [railEnd, setRailEnd] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const update = () => {
      const dot = lastDotRef.current;
      if (!dot) return;
      const c = container.getBoundingClientRect();
      const d = dot.getBoundingClientRect();
      setRailEnd(Math.max(0, c.bottom - (d.top + d.height / 2)));
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(container);
    if (lastDotRef.current) observer.observe(lastDotRef.current);

    return () => observer.disconnect();
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.06], [0, 1]);

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-3xl">
      {/* خط عمودی در سمت راست (شروع RTL) با انیمیشن پیشرفت اسکرول */}
      <div
        aria-hidden
        style={{ bottom: railEnd }}
        className="absolute right-[19px] top-2 w-0.5 rounded-full bg-border/80 sm:right-[23px]"
      >
        <motion.div
          style={{ scaleY: scale, opacity }}
          className="h-full w-full origin-top rounded-full bg-linear-to-b from-primary via-primary/80 to-brand-pink"
        />
      </div>

      <ol className="space-y-10 sm:space-y-12">
        {data.map((item, index) => (
          <motion.li
            key={item.year}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
            className="relative pr-14 sm:pr-24"
          >
            <div
              ref={index === data.length - 1 ? lastDotRef : undefined}
              className={cn(
                "absolute right-0 top-1 z-10 flex size-10 items-center justify-center rounded-full border-2 shadow-soft sm:size-12",
                item.highlight
                  ? "border-primary/30 bg-primary text-primary-foreground"
                  : "border-white bg-white text-primary ring-1 ring-brand-yellow/60",
              )}
            >
              {item.icon ?? <span className="size-2 rounded-full bg-current" />}
            </div>

            <div
              className={cn(
                "min-w-0 rounded-3xl border p-5 backdrop-blur-sm sm:p-6",
                item.highlight
                  ? "border-primary/25 bg-linear-to-l from-primary/10 via-white/85 to-white/85 shadow-soft"
                  : "border-border/70 bg-white/75 shadow-sm",
              )}
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-xl font-black leading-none text-primary sm:text-2xl">
                  {item.year}
                </span>
                <h3 className="text-base font-bold text-gray-900">
                  {item.title}
                </h3>
              </div>
              {item.content}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
