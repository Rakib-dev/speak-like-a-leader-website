import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import Body from "@/content/legal/terms.mdx";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that apply to using the ${site.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" Body={Body} />;
}
