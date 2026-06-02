import Link from "next/link";

type CtaBannerProps = {
  title: string;
  description: string;
};

export function CtaBanner({ title, description }: CtaBannerProps) {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-brand-blue to-brand-green px-6 py-10 text-white shadow-lg md:px-10">
      <h3 className="text-2xl font-bold md:text-3xl">{title}</h3>
      <p className="mt-3 max-w-2xl text-sm text-white/90 md:text-base">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-blue transition hover:bg-brand-yellow hover:text-slate-900"
        >
          Request a Consultation
        </Link>
        <Link
          href="/services"
          className="rounded-full border border-white/70 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          Explore Services
        </Link>
      </div>
    </section>
  );
}
