/**
 * "/" — the public entry page (what Money Plan is, then the country picker). A server component only
 * so it can declare the canonical URL: `/?change=country` and the other query switches are the
 * same page to search engines. The page itself lives in components/onboarding/RootHome.tsx.
 */
import type { Metadata } from "next";
import { RootHome } from "@/components/onboarding/RootHome";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export default function Home() {
  return <RootHome />;
}
