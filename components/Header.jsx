import Link from "next/link";
import Nav from "./Nav";
import MobileNav from "./MobileNav";

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule/70 bg-primary/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="font-serif text-2xl leading-none text-paper">
          Huzaifa Ahmad<span className="text-accent">.</span>
        </Link>
        <div className="hidden items-center gap-10 lg:flex">
          <Nav />
          <Link
            href="/#contact"
            className="rounded-full bg-paper px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent"
          >
            Get in touch
          </Link>
        </div>
        <div className="lg:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

export default Header;
