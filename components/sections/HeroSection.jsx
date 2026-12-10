"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Social from "@/components/Social";
import Stats from "@/components/Stats";

const AgentGraph = dynamic(() => import("@/components/AgentGraph"), { ssr: false });

const lines = [
  <>I build AI agents</>,
  <>that remember,</>,
  <>
    reason, and <span className="text-accent">ship.</span>
  </>,
];

const HeroSection = () => {
  const scope = useRef();

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hero-line", { yPercent: 110, duration: 1.2, stagger: 0.09 })
          .from(".hero-fade", { opacity: 0, y: 16, duration: 0.9, stagger: 0.06 }, 0.45);
      });
    },
    { scope }
  );

  return (
    <section id="home" ref={scope} className="relative flex min-h-[100svh] flex-col pt-24">
      <div className="container mx-auto grid flex-1 items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="pt-8 lg:pt-0">
          <h1 className="font-serif text-[clamp(3rem,6.6vw,5.75rem)] leading-[0.92] tracking-[-0.01em]">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <span className="hero-line block">{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-8 max-w-[46ch] text-lg leading-relaxed text-paper/75">
            I'm Abu Huzaifa Ahmad, a software engineer at Navtech. I design autonomous agents, RAG pipelines and the
            backends they run on, with Python, FastAPI, LangChain and CrewAI.
          </p>
          <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-accent-hover"
            >
              See the work
            </a>
            <a href="/assets2/resume/resume_portfolio.pdf" download className="link-draw text-sm text-paper">
              Download CV ↓
            </a>
          </div>
          <Social containerStyles="hero-fade mt-10 flex flex-wrap gap-x-6 gap-y-2" />
        </div>
        <AgentGraph autoplay className="hero-fade -mx-4 h-[300px] sm:h-[420px] lg:mx-0 lg:h-[560px]" />
      </div>
      <div className="container mx-auto mt-8">
        <Stats />
      </div>
    </section>
  );
};

export default HeroSection;
