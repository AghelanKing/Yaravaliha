import AboutHero from "@/components/MYUI/about/AboutHero";
import AboutStory from "@/components/MYUI/about/AboutStory";
import AboutFeatures from "@/components/MYUI/about/AboutFeatures";
import AboutEducationalExperience from "@/components/MYUI/about/AboutEducationalExperience";
import AboutCTA from "@/components/MYUI/about/AboutCTA";

function AboutPage() {
  return (
    <main className="container mx-auto mt-30 overflow-hidden px-5 py-10 sm:px-7">
      <AboutHero />
      <AboutStory />
      <AboutFeatures />
      <AboutEducationalExperience />
      <AboutCTA />
    </main>
  );
}

export default AboutPage;
