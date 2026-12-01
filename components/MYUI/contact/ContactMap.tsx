import { MapPin, Navigation } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

export const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=31.9142329,54.3673776";

function ContactMap() {
  return (
    <section className="mt-10 overflow-hidden rounded-[2rem] border bg-card">
      <BlurFade direction="up" inView inViewMargin="-60px">
        <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="text-sm font-bold text-green-700">
              آدرس فروشگاه
            </span>

            <h2 className="mt-3 text-2xl font-black">
              منتظر دیدارتون هستیم!
            </h2>

            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={17} className="shrink-0 text-green-700" />
              یاراولی‌ها، یزد
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:bg-primary/90"
          >
            <Navigation size={18} />
            مسیریابی با گوگل مپ
          </a>
        </div>
      </BlurFade>

      <BlurFade direction="up" delay={0.15} inView inViewMargin="-60px">
        <div className="h-87.5 w-full border-t sm:h-112.5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3386.7189487002233!2d54.362512049432524!3d31.914232807294436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fa61944316d8997%3A0x60b94cb3386a9742!2z24zYp9ixINin2YjZhNuMINmH2Kc!5e0!3m2!1sen!2s!4v1795632087659!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="موقعیت فروشگاه یاراولی‌ها روی گوگل مپ"
          />
        </div>
      </BlurFade>
    </section>
  );
}

export default ContactMap;
