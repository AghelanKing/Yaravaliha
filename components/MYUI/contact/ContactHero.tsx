import { MessageCircle } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";

function ContactHero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-[#EAF5E9] px-6 py-16 text-center sm:px-12">
      <div className="absolute -right-16 -top-20 size-64 rounded-full bg-green-300/30 blur-3xl" />
      <div className="absolute -bottom-20 -left-16 size-64 rounded-full bg-yellow-300/30 blur-3xl" />

      <div className="relative">
        <BlurFade direction="down">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-700 shadow-sm">
            <MessageCircle size={16} />
            ارتباط با یاراولی‌ها
          </span>
        </BlurFade>

        <h1 className="mt-7 text-3xl font-black leading-relaxed text-gray-900 sm:text-5xl">
          <TextAnimate as="span" by="word" animation="blurInUp" className="inline">
            ما همیشه آماده
          </TextAnimate>{" "}
          <span className="text-green-700">شنیدن صدای شما</span>{" "}
          <TextAnimate
            as="span"
            by="word"
            animation="blurInUp"
            delay={0.25}
            className="inline"
          >
            هستیم!
          </TextAnimate>
        </h1>

        <TextAnimate
          as="p"
          by="text"
          animation="blurIn"
          delay={0.2}
          className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-gray-600 sm:text-base"
        >
          سوالی درباره محصولات دارید؟ برای انتخاب ابزار آموزشی مناسب به
          راهنمایی نیاز دارید؟ از راه‌های ارتباطی زیر با ما در تماس باشید.
        </TextAnimate>
      </div>
    </section>
  );
}

export default ContactHero;
