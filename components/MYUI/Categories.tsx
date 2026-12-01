import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, Layers3 } from "lucide-react";
import { BlurFade } from "../ui/blur-fade";

type Category = {
  label: string;
  image: string;
  href: string;
};

export const categories: Category[] = [
  {
    label: "محصولات پایه اول",
    image: "/images/categories/1.webp",
    href: "/products?category=%D9%BE%D8%A7%DB%8C%D9%87%20%D8%A7%D9%88%D9%84",
  },
  {
    label: "محصولات پایه دوم",
    image: "/images/categories/2.webp",
    href: "/products?category=%D9%BE%D8%A7%DB%8C%D9%87%20%D8%AF%D9%88%D9%85",
  },
  {
    label: "محصولات پایه سوم",
    image: "/images/categories/3.webp",
    href: "/products?category=%D9%BE%D8%A7%DB%8C%D9%87%20%D8%B3%D9%88%D9%85",
  },
  {
    label: "محصولات پایه چهارم",
    image: "/images/categories/4.webp",
    href: "/products?category=%D9%BE%D8%A7%DB%8C%D9%87%20%DA%86%D9%87%D8%A7%D8%B1%D9%85",
  },
];

function Categories() {
  return (
    <section dir="rtl" className="py-18 sm:py-22">
      <div className="mx-auto max-w-[93%] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
            <Layers3 className="size-5" />
            یادگیری برای هر پایه
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">
            دسته‌بندی محصولات
          </h2>
          <p className="mt-3 text-muted-foreground">
            محصولات آموزشی مناسب هر پایه تحصیلی
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.label}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  category,
  index,
}: {
  category: Category;
  index: number;
}) {
  return (
    <BlurFade inView delay={index * 0.08} className="group relative h-full">
      <Link
        href={category.href}
        aria-label={category.label}
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition duration-300 hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-soft-lg"
      >
        <div className="relative aspect-4/3 overflow-hidden bg-muted">
          <Image
            src={category.image}
            alt={`عکس ${category.label}`}
            width={500}
            height={375}
            className="size-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary/25 via-transparent to-transparent" />
        </div>

        <div className="flex items-center justify-between gap-3 p-5">
          <h3 className="text-base font-extrabold text-foreground sm:text-lg">
            {category.label}
          </h3>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpLeft className="size-4" />
          </span>
        </div>
      </Link>
    </BlurFade>
  );
}

export default Categories;
