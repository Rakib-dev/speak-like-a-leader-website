import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Leadership Communication & Professional Development` },
  description: site.description,
  alternates: { canonical: "/" },
};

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
