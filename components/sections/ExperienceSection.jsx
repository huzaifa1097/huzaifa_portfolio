"use client";

import { useRef } from "react";
import SectionHeading from "@/components/SectionHeading";
import { useReveal } from "@/lib/useReveal";

const experienceData = [
  {
    company: "Navtech",
    position: "Software Engineer",
    duration: "Jun 2026 – Present",
    type: "Full-time · Hyderabad",
    description: [
      "Develop enterprise applications using Python and Frappe/ERPNext for international clients across multiple industries.",
      "Customize and extend ERPNext modules to fit client-specific business workflows and reporting needs.",
      "Collaborate with an experienced team on production deployments for enterprise clients on-site in Hyderabad.",
    ],
    skills: ["Python", "Frappe/ERPNext", "Enterprise Applications", "REST APIs"],
  },
  {
    company: "Independent / Freelance",
    position: "B2B Procurement Platform — Sole Engineer",
    duration: "Before Navtech",
    type: "Independent",
    description: [
      "Built and maintained a live B2B procurement platform end to end as the sole engineer.",
      "Designed REST APIs, PostgreSQL schemas, and catalogue/inventory data models for enterprise ordering workflows.",
      "Handled authentication, security, and full cloud deployment lifecycle independently.",
    ],
    skills: ["Backend Architecture", "REST APIs", "PostgreSQL", "Security", "Cloud Deployment"],
  },
];

const ExperienceSection = () => {
  const scope = useRef();
  useReveal(scope);

  return (
    <section id="experience" ref={scope} className="py-24 md:py-32">
      <div className="container mx-auto">
        <SectionHeading index="02" title="Where I've done the work." />
        <ol>
          {experienceData.map((item) => (
            <li key={item.company} className="reveal grid gap-6 border-t border-rule py-10 md:grid-cols-[240px_1fr] md:gap-12">
              <div className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                <p className="text-paper">{item.duration}</p>
                <p className="mt-2">{item.type}</p>
              </div>
              <div>
                <h3 className="font-serif text-4xl leading-tight">{item.position}</h3>
                <p className="mt-1 text-accent">{item.company}</p>
                <ul className="mt-6 max-w-[54ch] space-y-3 text-paper/75">
                  {item.description.map((point) => (
                    <li key={point} className="grid grid-cols-[1.25rem_1fr]">
                      <span className="text-muted">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-mono text-xs text-muted">{item.skills.join(" · ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
