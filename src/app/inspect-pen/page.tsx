import type { Metadata } from "next";
import { Landing } from "@/components/inspect-pen/Landing";

export const metadata: Metadata = {
  title: "InspectPro — Telescopic LED Inspection Pen",
  description:
    "Telescopic LED inspection pen with a magnetic tip. Light up dark corners and pick up dropped screws. Pay on delivery.",
};

type Param = string | string[] | undefined;
const first = (v: Param) => (Array.isArray(v) ? v[0] : v);

export default async function InspectPenPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: Param }>;
}) {
  const sp = await searchParams;
  return <Landing urlCountry={first(sp.country)?.toUpperCase()} />;
}
