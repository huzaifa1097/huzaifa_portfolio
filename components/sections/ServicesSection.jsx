"use client";

import { useRef } from "react";
import SectionHeading from "@/components/SectionHeading";
import { useReveal } from "@/lib/useReveal";

export const services = [
  {
    title: "AI agent development",
    description:
      "Full-stack AI systems that can reason, remember and work together, from the agent logic to the API and the interface around it.",
  },
  {
    title: "Agentic workflow automation",
    description:
      "Multi-agent pipelines in LangChain and CrewAI where specialised agents plan, delegate and act on real business processes end to end, not just answer questions.",
  },
  {
    title: "RAG & LLM integration",
    description:
      "Retrieval pipelines with vector search that ground models like Gemini and Groq in your own data, shipped into production with proper context, memory and guardrails.",
  },
];

const ServicesSection = () => {
  const scope = useRef();
  useReveal(scope);

  return (
    <section id="services" ref={scope} className="py-24 md:py-32">
      <div className="container mx-auto">
        <SectionHeading index="03" title="What I can build for you." />
        <ul>
          {services.map((s, i) => (
            <li
              key={s.title}
              className="reveal grid gap-4 border-t border-rule py-10 last:border-b md:grid-cols-[4rem_1fr_1.1fr] md:gap-10"
            >
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="font-serif text-4xl leading-tight">{s.title}</h3>
              <p className="max-w-[48ch] leading-relaxed text-paper/75">{s.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
