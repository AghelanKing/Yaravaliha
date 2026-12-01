import { Clock, MapPin } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

function ContactDetails() {
  return (
    <section className="mt-10 grid gap-5 sm:grid-cols-2">
      <BlurFade direction="right" inView inViewMargin="-60px">
        <div className="flex h-full items-start gap-4 rounded-3xl border bg-card p-7">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700">
            <Clock size={27} />
          </div>

          <div>
            <h2 className="text-lg font-black">ساعت پاسخ‌گویی</h2>
            <p className="mt-3 text-sm leading-8 text-muted-foreground">
              هرروز ساعت 18 الی 21 درخدمت شما هستیم
            </p>
          </div>
        </div>
      </BlurFade>

      <BlurFade direction="left" inView inViewMargin="-60px">
        <div className="flex h-full items-start gap-4 rounded-3xl border bg-card p-7">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-pink-100 text-pink-700">
            <MapPin size={27} />
          </div>

          <div>
            <h2 className="text-lg font-black">نشانی فروشگاه</h2>
            <p className="mt-3 text-sm leading-8 text-muted-foreground">
              استان یزد، یزد، بلوار شهید نواب صفوی، کوچه قدس
            </p>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}

export default ContactDetails;
