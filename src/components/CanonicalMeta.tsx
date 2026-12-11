"use client";

import { usePathname } from "next/navigation";
import { SITE_URL } from "@/lib/site-config";

export function CanonicalMeta() {
  const pathname = usePathname() || "";
  const url = `${SITE_URL}${pathname}`;
  
  return (
    <>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
    </>
  );
}
