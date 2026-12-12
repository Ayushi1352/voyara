import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutUs } from "@/components/sections/AboutUs";
import { Tours } from "@/components/sections/Tours";
import { Experiences } from "@/components/sections/Experiences";
import { Why } from "@/components/sections/Why";
import { Stats } from "@/components/sections/Stats";
import { Hotels } from "@/components/sections/Hotels";
import { Gallery } from "@/components/sections/Gallery";
import { Blogs } from "@/components/sections/Blogs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Cta } from "@/components/sections/Cta";

export default function Home() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  if (!sectionData) return null;

  const toursData = sectionData.Tours?.variants?.TravelTours1;
  const experiencesData = sectionData.Experiences?.variants?.TravelExperiences1;

  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.TravelHero1} />
      <AboutUs data={sectionData.AboutUs?.variants?.TravelAboutUs1} contentFirstOnMobile />
      <Tours data={toursData} items={toursData?.items} filters={toursData?.filters} tone="tint" />
      <Experiences data={experiencesData} items={experiencesData?.items} />
      <Why data={sectionData.Why?.variants?.TravelWhy1} contentFirstOnMobile />
      <Stats data={sectionData.Stats?.variants?.TravelStats1} />
      <Hotels data={sectionData.Hotels?.variants?.TravelHotels2} items={sectionData.Hotels?.variants?.TravelHotels1?.items} limit={3} showMeta={false} buttonUrl="/contact-us" tone="tint" />
      <Gallery data={sectionData.Gallery?.variants?.TravelGallery2} items={sectionData.Gallery?.variants?.TravelGallery1?.items} limit={8} />
      <Blogs data={sectionData.Blogs?.variants?.TravelBlogs1} items={sectionData.BlogGrid?.variants?.TravelBlogGrid1?.items} tone="tint" />
      <Testimonials data={sectionData.Testimonials?.variants?.TravelTestimonials1} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
