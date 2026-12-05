import type { Metadata } from "next";
import AboutHero from "@/components/MYUI/about/AboutHero";
import AboutStory from "@/components/MYUI/about/AboutStory";
import AboutFeatures from "@/components/MYUI/about/AboutFeatures";
import AboutEducationalExperience from "@/components/MYUI/about/AboutEducationalExperience";
import AboutCTA from "@/components/MYUI/about/AboutCTA";
import { buildOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "درباره ما",
  description:
    "با یاراولی‌ها آشنا شوید؛ تولیدکننده محصولات و ابزارهای کمک‌آموزشی برای دانش‌آموزان پایه اول تا چهارم دبستان، با تکیه بر تجربه تدریس آموزگاران.",
  alternates: {
    canonical: "/about",
  },
  openGraph: buildOpenGraph("/about"),
};

function AboutPage() {
  return (
    <div className="container mx-auto mt-30 overflow-hidden px-5 py-10 sm:px-7">
      <AboutHero />
      <AboutStory />
      <AboutFeatures />
      <AboutEducationalExperience />
      <AboutCTA />
    </div>
  );
}

export default AboutPage;
