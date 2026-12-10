"use client";

import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Social from "@/components/Social";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/components/sections/ServicesSection";
import { useReveal } from "@/lib/useReveal";

const EMAIL = "ahmadhuzaifa1097@gmail.com";
const PHONE = "+91 94150 98983";

const field = "h-12 rounded-none border-0 border-b border-rule bg-transparent px-0 text-base text-paper placeholder:text-muted focus-visible:border-accent focus-visible:ring-0 focus-visible:ring-offset-0";

const ContactSection = () => {
  const scope = useRef();
  const [topic, setTopic] = useState("");
  useReveal(scope);

  // No backend: hand the message to the visitor's mail app, prefilled.
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${topic || "Hello"} — from ${f.get("name")}`;
    const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" ref={scope} className="py-24 md:py-32">
      <div className="container mx-auto">
        <SectionHeading index="05" title="Have something to build? Let's talk." />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <a
              href={`mailto:${EMAIL}`}
              className="link-draw break-all font-serif text-[clamp(1.75rem,4vw,3rem)] leading-tight text-accent"
            >
              {EMAIL}
            </a>
            <dl className="mt-10 space-y-4">
              <div className="grid grid-cols-[6rem_1fr] border-t border-rule pt-4">
                <dt className="text-sm text-muted">Phone</dt>
                <dd>
                  <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="link-draw">
                    {PHONE}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] border-t border-rule pt-4">
                <dt className="text-sm text-muted">Based in</dt>
                <dd>Lucknow, India</dd>
              </div>
            </dl>
            <Social containerStyles="mt-10 flex flex-wrap gap-x-6 gap-y-2" />
          </div>

          <form onSubmit={onSubmit} className="reveal flex flex-col gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className={field} />
              <Input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={field} />
            </div>
            <Select value={topic} onValueChange={setTopic}>
              <SelectTrigger aria-label="What is it about?" className={`${field} w-full text-left ${topic ? "" : "text-muted"}`}>
                <SelectValue placeholder="What is it about?" />
              </SelectTrigger>
              <SelectContent className="border-rule bg-primary text-paper">
                {services.map((s) => (
                  <SelectItem key={s.title} value={s.title}>
                    {s.title}
                  </SelectItem>
                ))}
                <SelectItem value="Something else">Something else</SelectItem>
              </SelectContent>
            </Select>
            <Textarea
              name="message"
              required
              placeholder="Tell me about the project"
              aria-label="Message"
              className={`${field} h-40 resize-none py-3`}
            />
            <button
              type="submit"
              className="self-start rounded-full bg-accent px-7 py-3 text-sm font-medium text-primary transition-colors hover:bg-accent-hover"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
