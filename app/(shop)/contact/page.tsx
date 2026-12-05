import type { Metadata } from "next";
import ContactHero from "@/components/MYUI/contact/ContactHero";
import ContactCards from "@/components/MYUI/contact/ContactCards";
import FeedbackForm from "@/components/MYUI/contact/FeedbackForm";
import ContactMap from "@/components/MYUI/contact/ContactMap";
import ContactDetails from "@/components/MYUI/contact/ContactDetails";
import ContactCTA from "@/components/MYUI/contact/ContactCTA";
import { buildOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "راه‌های ارتباط با یاراولی‌ها؛ تماس تلفنی، مراجعه حضوری به فروشگاه در یزد و دریافت راهنمایی برای انتخاب محصولات کمک‌آموزشی مناسب پایه تحصیلی.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: buildOpenGraph("/contact"),
};

function ContactPage() {
  return (
    <div className="container mx-auto mt-30 px-5 py-12 sm:px-7">
      <ContactHero />
      <ContactCards />
      <FeedbackForm />
      <ContactMap />
      <ContactDetails />
      <ContactCTA />
    </div>
  );
}

export default ContactPage;
