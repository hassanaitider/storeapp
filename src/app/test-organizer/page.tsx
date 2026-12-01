import type { Metadata } from "next";
import { Landing } from "@/components/test-organizer/Landing";

export const metadata: Metadata = {
  title: "Test Organizer",
  description: "Standalone test landing page: storage organizer.",
  robots: { index: false, follow: false },
};

export default async function TestOrganizerPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string | string[] }>;
}) {
  const raw = (await searchParams).country;
  return <Landing urlCountry={Array.isArray(raw) ? raw[0] : raw} />;
}
