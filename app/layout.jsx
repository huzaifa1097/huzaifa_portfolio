import "./globals.css";
import { Instrument_Serif, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata = {
  title: "Abu Huzaifa Ahmad — AI & backend engineer",
  description:
    "Software engineer building autonomous AI agents, RAG pipelines and the backends they run on.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <Header />
        <SmoothScroll>
          <main>{children}</main>
          <footer className="container mx-auto flex flex-col gap-2 border-t border-rule py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between">
            <span>© {new Date().getFullYear()} Abu Huzaifa Ahmad</span>
            <span>Built with Next.js, GSAP and Three.js</span>
          </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}
