import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  BrandIntro,
  CorporateCTA,
  DevelopmentAreas,
  FeaturedProgrammes,
  FounderSpotlight,
  Hero,
  Methodology,
  NewsletterSignup,
  Philosophy,
  ResourcesPreview,
  TestimonialsSection,
} from "@/components/sections/home";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} | Leadership Communication & Professional Development`,
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <Philosophy />
      <DevelopmentAreas />
      <FeaturedProgrammes />
      <FounderSpotlight />
      <Methodology />
      <TestimonialsSection />
      <ResourcesPreview />
      <CorporateCTA />
      <NewsletterSignup />
    </>
  );
}
