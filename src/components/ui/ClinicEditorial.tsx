import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--editorial-display",
});

const body = DM_Sans({ subsets: ["latin"], variable: "--editorial-body" });

export default function ClinicEditorial({ children, page }: {
  children: ReactNode;
  page: "about" | "doctor" | "reach" | "policy";
}) {
  return <div className={`vc vc-editorial vc-${page} ${display.variable} ${body.variable}`}>{children}</div>;
}
