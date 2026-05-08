import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anand Jewels POS",
  robots: { index: false, follow: false },
};

export default function PosLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-[#0f0808]">{children}</div>;
}
