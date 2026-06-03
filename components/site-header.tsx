"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, navLinks } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-lg">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.JPG"
            alt={`${company.name} logo`}
            width={52}
            height={52}
            className="h-12 w-12 rounded-full border border-brand-blue/20 object-cover"
            priority
          />
          <div className="hidden max-w-[11rem] sm:block lg:max-w-sm">
            <p className="text-xs font-semibold leading-snug text-slate-900 lg:text-sm">
              {company.name}
            </p>
            <p className="text-xs text-slate-500">Monrovia, Liberia</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-blue text-white"
                    : "text-slate-700 hover:bg-brand-sky/20 hover:text-brand-blue"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="rounded-full bg-brand-orange px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-green"
        >
          Get Quote
        </Link>
      </div>
      <nav className="mx-auto flex w-full max-w-6xl gap-1 overflow-x-auto px-4 pb-3 md:hidden md:px-6">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
                isActive
                  ? "bg-brand-blue text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-brand-sky/20 hover:text-brand-blue"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
