"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/SectionHeading";
import { useReveal } from "@/lib/useReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lead =
  "I'm a software engineer who builds AI systems and the dependable backends they run on.";

const skills = [
  { group: "Languages", items: ["Python", "Java", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { group: "AI", items: ["LangChain", "CrewAI", "RAG", "Vector databases"] },
  { group: "Backend", items: ["FastAPI", "Spring Boot", "Frappe/ERPNext", "PostgreSQL", "Firebase"] },
  { group: "Front end", items: ["React", "Next.js", "Tailwind CSS"] },
  { group: "Cloud & tools", items: ["Google Cloud", "Docker", "Vercel", "Git", "GitHub", "Postman"] },
];

const education = [
  { institution: "Galgotias University", degree: "Computer Science and Engineering", duration: "2021 – 2025" },
  { institution: "Central Academy, Lucknow", degree: "Intermediate, CBSE", duration: "2019 – 2021" },
  { institution: "City Montessori School, Lucknow", degree: "High School, ICSE", duration: "2017 – 2019" },
];

const ResumeSection = () => {
  const scope = useRef();
  useReveal(scope);

  // the lead sentence brightens word by word as it scrolls through the viewport
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".lead-word", { opacity: 0.2 }); // staggered fromTo only pre-renders the first word
        gsap.to(
          ".lead-word",
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ".lead", start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
      });
    },
    { scope }
  );

  return (
    <section id="resume" ref={scope} className="py-24 md:py-32">
      <div className="container mx-auto">
        <SectionHeading index="04" title="The person behind the commits." />

        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <figure className="reveal">
            <div className="relative aspect-square overflow-hidden rounded-lg border border-rule bg-black">
              <Image
                src="/assets2/photo3.png"
                alt="Portrait of Abu Huzaifa Ahmad"
                fill
                sizes="(min-width: 960px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-xs text-muted">Lucknow, India</figcaption>
          </figure>

          <div>
            <p className="lead font-serif text-4xl leading-[1.15] md:text-5xl">
              {lead.split(" ").map((w, i) => (
                <span key={i} className="lead-word">
                  {w}{" "}
                </span>
              ))}
            </p>
            <p className="reveal mt-8 max-w-[52ch] leading-relaxed text-paper/75">
              My AI work includes OmniLeap, an agentic platform with RAG-based long-term memory and multi-agent
              orchestration using LangChain and CrewAI, deployed on Google Cloud Run with Docker. At Navtech I build
              enterprise applications with Python and Frappe/ERPNext for international clients across several industries,
              on top of a solid grounding in traditional backends with Java and Spring Boot.
            </p>

            <h3 className="reveal mt-16 font-mono text-xs uppercase tracking-[0.2em] text-muted">Skills</h3>
            <dl className="mt-4">
              {skills.map((s) => (
                <div key={s.group} className="reveal grid gap-1 border-t border-rule py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-sm text-muted">{s.group}</dt>
                  <dd>{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>

            <h3 className="reveal mt-16 font-mono text-xs uppercase tracking-[0.2em] text-muted">Education</h3>
            <ul className="mt-4">
              {education.map((e) => (
                <li key={e.institution} className="reveal grid gap-1 border-t border-rule py-4 sm:grid-cols-[9rem_1fr]">
                  <span className="font-mono text-xs leading-6 text-muted">{e.duration}</span>
                  <div>
                    <p>{e.institution}</p>
                    <p className="text-sm text-muted">{e.degree}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
