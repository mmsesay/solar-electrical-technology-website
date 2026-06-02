import { CtaBanner } from "@/components/cta-banner";
import { SectionTitle } from "@/components/section-title";
import { faqItems } from "@/lib/site-data";

export default function FaqPage() {
  return (
    <div className="space-y-14">
      <section className="rounded-3xl bg-white p-7 shadow-sm md:p-10">
        <SectionTitle
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Helpful answers about installation, support, maintenance, and project planning."
        />
      </section>

      <section className="space-y-4">
        {faqItems.map((item) => (
          <details key={item.question} className="rounded-2xl bg-white p-5 shadow-sm">
            <summary className="cursor-pointer list-none text-lg font-semibold text-slate-900">
              {item.question}
            </summary>
            <p className="mt-3 text-slate-600">{item.answer}</p>
          </details>
        ))}
      </section>

      <CtaBanner
        title="Still have questions?"
        description="Reach out to us and our team will guide you on the best solar setup for your location."
      />
    </div>
  );
}
