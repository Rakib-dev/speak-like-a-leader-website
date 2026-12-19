import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";
import Body from "@/content/legal/terms.mdx";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `The terms that apply to using the ${site.name} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" Body={Body} />;
}
