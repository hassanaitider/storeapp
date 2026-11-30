import type { Metadata } from "next";
import { Landing } from "@/components/socket-wrench/Landing";

export const metadata: Metadata = {
  title: "Universal Multi-function Socket Wrench",
  description:
    "One universal wrench that fits on your drill: loosen rusty or rounded bolts in seconds. Pay on delivery.",
};

type Param = string | string[] | undefined;
const first = (v: Param) => (Array.isArray(v) ? v[0] : v);

export default async function SocketWrenchPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: Param; lang?: Param }>;
}) {
  const sp = await searchParams;
  const lang = first(sp.lang)?.toLowerCase();
  return (
    <Landing
      urlCountry={first(sp.country)?.toUpperCase()}
      urlLang={lang === "en" || lang === "fr" || lang === "sw" ? lang : undefined}
    />
  );
}
