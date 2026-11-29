import type { Metadata } from "next";
import { Landing } from "@/components/socket-wrench/Landing";

export const metadata: Metadata = {
  title: "Socket Wrench",
  description: "Standalone test landing page: universal socket wrench.",
  robots: { index: false, follow: false },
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
