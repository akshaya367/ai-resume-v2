"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, FileText, PlusCircle, Home } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/builder", label: "Create Resume", icon: PlusCircle },
  { href: "/my-resumes", label: "My Resumes", icon: FileText },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 print:hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="p-1.5 rounded-lg bg-brand/20 border border-brand/30 group-hover:bg-brand/30 transition-colors">
              <Sparkles className="w-5 h-5 text-brand-light" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Resume<span className="text-brand-light">AI</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                    ${isActive
                      ? "bg-brand/15 text-brand-light border border-brand/20"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      {/* Bottom border glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-brand/20 to-transparent" />
    </nav>
  );
}
