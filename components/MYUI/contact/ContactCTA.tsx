import { MessageCircle, Phone } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";

function ContactCTA() {
  return (
    <section className="mt-16 rounded-[2rem] bg-[#FFF5DF] px-6 py-12 text-center sm:px-10">
      <BlurFade direction="down" inView inViewMargin="-40px">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-yellow-300 text-yellow-900">
          <MessageCircle size={27} />
        </div>
      </BlurFade>

      <TextGenerateEffect
        words="سوالی دارید؟ خوشحال می‌شیم کمکتون کنیم!"
        classNameWord="text-2xl font-black text-gray-900"
      />

      <TextAnimate
        as="p"
        by="word"
        animation="fadeIn"
        delay={0.3}
        className="mx-auto mt-4 max-w-xl text-sm leading-8 text-gray-600"
      >
        برای اطلاع از محصولات و دریافت راهنمایی بیشتر، با ما تماس بگیرید.
      </TextAnimate>

      <BlurFade delay={0.2} direction="up" inView inViewMargin="-40px">
        <a
          href="tel:09913691898"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-700 px-7 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:bg-green-800"
        >
          <Phone size={18} />
          تماس با یاراولی‌ها
        </a>
      </BlurFade>
    </section>
  );
}

export default ContactCTA;
