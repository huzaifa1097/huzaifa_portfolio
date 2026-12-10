"use client";

import Link from "next/link";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { links, useNavActive } from "@/components/Nav";

const MobileNav = () => {
  const isActive = useNavActive();
  return (
    <Sheet>
      <SheetTrigger className="font-mono text-xs uppercase tracking-[0.2em] text-paper" aria-label="Open menu">
        Menu
      </SheetTrigger>
      <SheetContent className="flex flex-col border-rule bg-primary text-paper">
        <SheetTitle className="mt-8 font-serif text-3xl font-normal text-paper">Huzaifa Ahmad</SheetTitle>
        <nav aria-label="Mobile" className="mt-12 flex flex-col">
          {links.map((link, i) => (
            <SheetClose asChild key={link.hash}>
              <Link
                href={`/#${link.hash}`}
                className={`flex items-baseline gap-4 border-t border-rule py-4 font-serif text-3xl ${isActive(link.hash) ? "text-accent" : "text-paper"}`}
              >
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                {link.name}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
