import { DM_Sans } from "next/font/google";
import type { ReactNode } from "react";

const body = DM_Sans({ subsets: ["latin"], variable: "--editorial-body" });

export default function ClinicEditorial({ children, page }: {
  children: ReactNode;
  page: "about" | "doctor" | "reach" | "policy";
}) {
  return <div className={`vc vc-editorial vc-${page} ${body.variable}`}>{children}</div>;
}
