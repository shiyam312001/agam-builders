"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  return <Navbar variant={isHome ? "hero" : "listing"} />;
}
