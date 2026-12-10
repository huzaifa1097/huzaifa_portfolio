"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/SectionHeading";
import { useReveal } from "@/lib/useReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AgentGraph = dynamic(() => import("@/components/AgentGraph"), { ssr: false });

const omnileap = {
  title: "OmniLeap",
  category: "Full-stack AI agent",
  image: "/assets2/work/chat-ui.png",
  live: "https://omni-leap-ai-agent.vercel.app",
  github: "https://github.com/huzaifa1097/omni-leap-ai-agent",
  stack: ["Python", "FastAPI", "Next.js", "LangChain", "CrewAI", "ChromaDB", "Firebase", "Docker", "Cloud Run"],
  steps: [
    {
      title: "A request comes in",
      text: "A Next.js and React front end sends the conversation to a Python and FastAPI backend, running serverless on Google Cloud Run.",
    },
    {
      title: "It remembers",
      text: "Long-term memory through RAG: relevant past context is pulled from a ChromaDB vector store before the model sees the request.",
    },
    {
      title: "Agents split the work",
      text: "LangChain and CrewAI agents plan, delegate to each other and execute code on their own to get the task done.",
    },
    {
      title: "An answer ships",
      text: "The result comes back grounded in that memory, from a Dockerised system I built and deployed end to end.",
    },
  ],
};

const more = [
  {
    num: "02",
    title: "Uber-style ride booking API",
    category: "Backend",
    summary: "REST API with Rider, Driver and Admin roles, JWT auth, and PostGIS spatial queries for driver matching. Deployed on AWS Elastic Beanstalk.",
    stack: "Java · Spring Boot · PostgreSQL · PostGIS",
    image: "/assets2/work/uber.png",
    live: "http://uber-spring-boot-env.eba-retfie2d.eu-north-1.elasticbeanstalk.com/swagger-ui/index.html",
    github: "https://github.com/huzaifa1097/uber-spring-boot",
  },
  {
    num: "03",
    title: "Stubnb",
    category: "Full stack",
    summary: "A MERN app where students search, book and review housing near their campus, with budget filters and proximity search.",
    stack: "MongoDB · Express · React · Node.js",
    image: "/assets2/work/stubnb.png",
    live: "https://stubnb.netlify.app",
    github: "https://github.com/huzaifa1097/Stubnb",
  },
  {
    num: "04",
    title: "Spotify interface clone",
    category: "Front end",
    summary: "A recreation of Spotify's web player interface in plain HTML and CSS.",
    stack: "HTML · CSS",
    image: "/assets2/work/Spotify.png",
    live: "https://lowkeyhuzaifa.github.io/Spotify-Clone",
    github: "https://github.com/huzaifa1097/Spotify-Clone",
  },
];

const Links = ({ live, github }) => (
  <div className="flex gap-6 font-mono text-xs uppercase tracking-[0.15em]">
    <a href={live} target="_blank" rel="noopener noreferrer" className="link-draw text-paper">
      Live ↗
    </a>
    <a href={github} target="_blank" rel="noopener noreferrer" className="link-draw text-muted hover:text-paper">
      Code ↗
    </a>
  </div>
);

const ProjectsSection = () => {
  const scope = useRef();
  const pin = useRef();
  const list = useRef();
  const previewBox = useRef();
  const [step, setStep] = useState(3);
  const [pinned, setPinned] = useState(false);
  const [preview, setPreview] = useState(0);

  useReveal(scope);

  useGSAP(
    () => {
      gsap.matchMedia().add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
        setPinned(true);
        setStep(0);
        ScrollTrigger.create({
          trigger: pin.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.4}`,
          pin: true,
          onUpdate: (self) => setStep(Math.min(3, Math.floor(self.progress * 4))),
        });
        // sticky can't work inside the smoother's transformed content, so pin the preview instead
        ScrollTrigger.create({
          trigger: previewBox.current,
          start: "top 112px",
          end: () => `+=${Math.max(0, list.current.offsetHeight - previewBox.current.offsetHeight)}`,
          pin: true,
        });
        return () => {
          setPinned(false);
          setStep(3);
        };
      });
    },
    { scope }
  );

  return (
    <section id="projects" ref={scope} className="py-24 md:py-32">
      <div className="container mx-auto">
        <SectionHeading index="01" title="Things I've built end to end." />
      </div>

      {/* featured: pinned on desktop while the pipeline lights up step by step */}
      <div ref={pin} className="lg:flex lg:h-screen lg:items-center lg:pt-16">
        <div className="container mx-auto grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <h3 className="font-serif text-6xl leading-none md:text-7xl">{omnileap.title}</h3>
            <p className="mb-8 mt-2 text-muted">{omnileap.category}, architected and deployed end to end.</p>
            <ol className="space-y-5">
              {omnileap.steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`grid grid-cols-[2rem_1fr] border-t border-rule pt-4 transition-opacity duration-500 ${
                    !pinned || i <= step ? "opacity-100" : "opacity-45"
                  }`}
                >
                  <span className={`font-mono text-xs ${!pinned || i <= step ? "text-accent" : "text-muted"}`}>0{i + 1}</span>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 font-mono text-xs leading-relaxed text-muted">{omnileap.stack.join(" · ")}</p>
            <div className="mt-6">
              <Links live={omnileap.live} github={omnileap.github} />
            </div>
          </div>
          <AgentGraph
            step={step}
            autoplay={!pinned}
           
            className="order-first h-[300px] sm:h-[400px] lg:order-none lg:h-[70vh]"
          />
        </div>
      </div>

      <div className="container mx-auto">
        <figure className="reveal mt-16 lg:mt-24">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-rule">
            <Image src={omnileap.image} alt="OmniLeap chat interface" fill sizes="(min-width: 1200px) 1170px, 100vw" className="object-cover object-top" />
          </div>
          <figcaption className="mt-3 font-mono text-xs text-muted">OmniLeap's chat interface</figcaption>
        </figure>

        {/* more work: numbered rows, the preview on the right follows the hovered row */}
        <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_440px]">
          <ul ref={list}>
            {more.map((p, i) => (
              <li
                key={p.num}
                onMouseEnter={() => setPreview(i)}
                onFocus={() => setPreview(i)}
                className="reveal group border-t border-rule py-8 last:border-b"
              >
                <div className="grid grid-cols-[3rem_1fr] gap-y-3">
                  <span className="pt-2 font-mono text-xs text-muted group-hover:text-accent">{p.num}</span>
                  <div>
                    <h3 className="font-serif text-4xl leading-tight transition-colors group-hover:text-accent">{p.title}</h3>
                    <p className="mt-3 max-w-[50ch] text-muted">{p.summary}</p>
                    <p className="mt-3 font-mono text-xs text-muted">{p.category} · {p.stack}</p>
                    <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-lg border border-rule lg:hidden">
                      <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="100vw" className="object-cover object-top" />
                    </div>
                    <div className="mt-5">
                      <Links live={p.live} github={p.github} />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block">
            <div ref={previewBox} className="sticky top-28 aspect-[4/3] overflow-hidden rounded-lg border border-rule">
              {more.map((p, i) => (
                <Image
                  key={p.num}
                  src={p.image}
                  alt={i === preview ? `${p.title} screenshot` : ""}
                  fill
                  sizes="440px"
                  className={`object-cover object-top transition-opacity duration-500 ${i === preview ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
