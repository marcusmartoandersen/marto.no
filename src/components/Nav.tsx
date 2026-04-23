"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fafafa]/90 backdrop-blur-sm border-b border-black/5">
      <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold tracking-tight hover:opacity-60 transition-opacity">
          Marcus Marto Andersen
        </Link>
        <div className="flex items-center gap-8">
          <Link
            href="/#projects"
            className={`text-sm transition-opacity hover:opacity-60 ${pathname === "/" ? "opacity-100" : "opacity-50"}`}
          >
            Work
          </Link>
          <Link
            href="/#contact"
            className="text-sm transition-opacity hover:opacity-60"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
