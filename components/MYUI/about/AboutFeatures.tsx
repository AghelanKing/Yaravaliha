import { BookOpen, Brain, Heart, Palette } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";

const features = [
  {
    icon: Brain,
    title: "یادگیری با بازی",
    description: "تمرین و یادگیری با فعالیت‌های جذاب و بازی‌های آموزشی.",
    color: "bg-violet-100 text-violet-700",
    rotate: "rotate-2",
  },
  {
    icon: Palette,
    title: "طراحی خلاقانه",
    description: "ابزارهای آموزشی با طراحی متناسب با نیاز دانش‌آموزان.",
    color: "bg-orange-100 text-orange-700",
    rotate: "-rotate-2",
  },
  {
    icon: BookOpen,
    title: "کیفیت کاربردی",
    description: "کاغذ ضخیم و لمینت براق برای تمرین و نوشتن با ماژیک.",
    color: "bg-green-100 text-green-700",
    rotate: "rotate-2",
  },
  {
    icon: Heart,
    title: "قیمت مناسب",
    description: "تلاش برای ارائه محصولات باکیفیت و قیمت اقتصادی.",
    color: "bg-pink-100 text-pink-700",
    rotate: "-rotate-2",
  },
];

function AboutFeatures() {
  return (
    <section className="rounded-[2.5rem] bg-[#F1F8ED] px-5 py-14 sm:px-10 sm:py-16">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <BlurFade direction="up" inView inViewMargin="-60px">
          <span className="font-bold text-green-700">چرا یاراولی‌ها؟</span>
        </BlurFade>

        <TextAnimate
          once
          as="h2"
          by="word"
          animation="blurInUp"
          delay={0.1}
          className="mt-4 text-2xl font-black text-gray-900 sm:text-3xl"
        >
          هر محصول، یک قدم به یادگیری بهتر
        </TextAnimate>

        <TextAnimate
          once
          as="p"
          by="word"
          animation="fadeIn"
          delay={0.2}
          className="mt-5 text-sm leading-8 text-gray-600"
        >
          در طراحی محصولات، به کیفیت، کاربرد آموزشی و تجربه استفاده دانش‌آموزان
          توجه می‌کنیم.
        </TextAnimate>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <BlurFade
              key={feature.title}
              delay={index * 0.1}
              direction="up"
              inView
              inViewMargin="-60px"
              className="h-full min-w-0"
            >
              <div
                className={`group h-full min-w-0 rounded-3xl border border-white bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl ${feature.rotate}`}
              >
                <div
                  className={`flex size-14 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 ${feature.color}`}
                >
                  <Icon size={27} />
                </div>
                <h3 className="mt-6 text-lg font-black text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-8 text-gray-600">
                  {feature.description}
                </p>
              </div>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}

export default AboutFeatures;
