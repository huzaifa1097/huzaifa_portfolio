"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActiveSection } from "@/lib/useActiveSection";

export const links = [
  { name: "Work", hash: "projects" },
  { name: "Experience", hash: "experience" },
  { name: "Services", hash: "services" },
  { name: "About", hash: "resume" },
  { name: "Contact", hash: "contact" },
];

const sectionIds = ["home", ...links.map((l) => l.hash)];

export const useNavActive = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(sectionIds, isHome);
  return (hash) => (isHome ? active === hash : pathname === `/${hash}`);
};

const Nav = () => {
  const isActive = useNavActive();
  return (
    <nav aria-label="Main" className="flex items-center gap-7">
      {links.map((link) => (
        <Link
          key={link.hash}
          href={`/#${link.hash}`}
          aria-current={isActive(link.hash) ? "true" : undefined}
          className={`link-draw text-sm transition-colors ${isActive(link.hash) ? "text-paper" : "text-muted hover:text-paper"}`}
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
};

export default Nav;
