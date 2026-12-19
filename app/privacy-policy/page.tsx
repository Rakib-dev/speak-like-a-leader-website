import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import Body from "@/content/legal/privacy-policy.mdx";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects personal information.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" Body={Body} />;
}
