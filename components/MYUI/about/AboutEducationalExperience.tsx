import { Heart } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";

function AboutEducationalExperience() {
  return (
    <section className="my-20 overflow-hidden rounded-[2.5rem] bg-[#FCECF2] px-5 py-12 sm:my-24 sm:px-12 sm:py-14">
      <div className="grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <BlurFade direction="up" inView inViewMargin="-60px">
            <span className="font-bold text-pink-700">پشتوانه آموزشی</span>
          </BlurFade>

          <TextAnimate
            once
            as="h2"
            by="word"
            animation="blurInUp"
            delay={0.1}
            className="mt-4 text-2xl font-black leading-relaxed text-gray-900 sm:text-3xl"
          >
            طراحی با تجربه، برای یادگیری بهتر
          </TextAnimate>

          <TextAnimate
            once
            as="p"
            by="word"
            animation="blurIn"
            delay={0.2}
            className="mt-5 min-w-0 max-w-2xl text-sm leading-9 text-gray-600 sm:text-base"
          >
            طراحی محصولات یاراولی‌ها با همراهی آموزگار پایه اول و با ۱۳ سال تجربه
            آموزشی انجام می‌شود. همچنین محصولات توسط چند آموزگار بررسی شده‌اند تا
            کاربرد آن‌ها در فرایند یادگیری بهتر ارزیابی شود.
          </TextAnimate>
        </div>

        <BlurFade
          direction="left"
          inView
          inViewMargin="-60px"
          className="min-w-0 justify-self-start lg:justify-self-auto"
        >
          <div className="flex size-20 items-center justify-center rounded-[2rem] bg-white text-pink-600 shadow-sm sm:size-28 lg:size-36">
            <Heart className="size-9 sm:size-12 lg:size-[58px]" />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

export default AboutEducationalExperience;
