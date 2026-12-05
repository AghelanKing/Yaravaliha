import type { Metadata } from "next";
import AboutMe from "@/components/MYUI/AboutMe";
import BestSellers from "@/components/MYUI/BestSellers";
import Categories from "@/components/MYUI/Categories";
import HeroSection from "@/components/MYUI/HeroSection";
import WhySection from "@/components/MYUI/WhySection";
import HomeCta from "@/components/MYUI/HomeCta";
import { buildOpenGraph, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: buildOpenGraph("/"),
};

export default async function Page() {
  return (
    <div>
      <HeroSection />
      <Categories />
      <BestSellers />
      <AboutMe />
      <WhySection />
      <HomeCta />
    </div>
  );
}
