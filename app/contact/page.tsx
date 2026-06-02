import { ContactForm } from "@/components/contact-form";
import { SectionTitle } from "@/components/section-title";
import { company } from "@/lib/site-data";

export default function ContactPage() {
  return (
    <div className="space-y-12">
      <section className="rounded-3xl bg-white p-7 shadow-sm md:p-10">
        <SectionTitle
          eyebrow="Contact"
          title="Talk to us about your solar project"
          description="Send your requirements and we will get back to you with practical recommendations and next steps."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
        <aside className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Contact Information</h3>
          <p className="text-slate-600">{company.address}</p>

          <div className="space-y-2 text-sm">
            <p>
              <span className="font-semibold text-slate-900">Phone:</span>{" "}
              <a href={company.phoneHrefPrimary} className="text-brand-blue hover:text-brand-green">
                {company.phonePrimary}
              </a>
            </p>
            <p>
              <span className="font-semibold text-slate-900">Alt Phone:</span>{" "}
              <a
                href={company.phoneHrefSecondary}
                className="text-brand-blue hover:text-brand-green"
              >
                {company.phoneSecondary}
              </a>
            </p>
            <p>
              <span className="font-semibold text-slate-900">Email:</span>{" "}
              <a href={`mailto:${company.email}`} className="text-brand-blue hover:text-brand-green">
                {company.email}
              </a>
            </p>
          </div>

          <div className="rounded-xl border border-brand-blue/20 bg-brand-blue/5 p-4 text-sm text-slate-700">
            Form submissions are wired to the `/api/contact` endpoint and ready for
            your Nodemailer SMTP configuration.
          </div>
        </aside>

        <ContactForm />
      </section>
    </div>
  );
}
