import Link from "next/link";
import { company, navLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="space-y-3">
          <h3 className="text-base font-semibold leading-snug text-white">
            {company.name}
          </h3>
          <p className="text-sm text-slate-300">{company.tagLine}</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-100">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand-orange">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-100">
            Contact
          </h3>
          <p>{company.address}</p>
          <p>
            <a href={company.phoneHrefPrimary} className="hover:text-brand-orange">
              {company.phonePrimary}
            </a>{" "}
            /{" "}
            <a href={company.phoneHrefSecondary} className="hover:text-brand-orange">
              {company.phoneSecondary}
            </a>
          </p>
          <p>
            <a href={`mailto:${company.email}`} className="hover:text-brand-orange">
              {company.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  );
}
