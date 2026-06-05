import Image from "next/image";
import { CtaBanner } from "@/components/cta-banner";
import { SectionTitle } from "@/components/section-title";

const sampleProjects = [
  {
    name: "Residential Backup Solar System",
    type: "Home Installation",
    image: "/solaretes_photos/3398c657-4abf-4d13-a4c5-1d5e0871937c.JPG",
    imageAlt: "Completed residential solar inverter and battery bank installation",
    result:
      "Improved daily power availability and reduced dependency on unstable utility supply.",
  },
  {
    name: "Commercial Office Hybrid Solution",
    type: "Business Facility",
    image: "/solaretes_photos/58098718-8e45-462b-b2ec-3a02a4c6d551.JPG",
    imageAlt: "Large commercial solar panel array on a steel support structure",
    result:
      "Enabled stable operations during outages and lowered fuel usage from generators.",
  },
  {
    name: "School Campus Energy Upgrade",
    type: "Institution",
    image: "/solaretes_photos/091275fc-565d-4434-8b24-056bc0a2a50d.JPG",
    imageAlt: "Technician installing solar panels on a building rooftop",
    result:
      "Improved classroom productivity through dependable lighting and core power supply.",
  },
  {
    name: "NGO Facility Technical Support Program",
    type: "Organization / NGO",
    image: "/solaretes_photos/0f92312b-4fe7-469c-91ad-45dddd39b4e4.JPG",
    imageAlt: "Indoor solar inverter, battery storage, and electrical panel installation",
    result:
      "Established preventive maintenance checks and faster response to technical issues.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-14">
      <section className="rounded-3xl bg-white p-7 shadow-sm md:p-10">
        <SectionTitle
          eyebrow="Projects"
          title="Solutions built around customer outcomes"
          description="Our work focuses on system reliability, practical engineering, and long-term technical support for urban and rural Liberia."
        />
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {sampleProjects.map((project) => (
          <article
            key={project.name}
            className="overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-green">
                {project.type}
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">{project.name}</h3>
              <p className="mt-3 text-slate-600">{project.result}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="text-2xl font-bold text-slate-900">Project Philosophy</h3>
        <p className="mt-3 text-slate-600">
          Every system is designed with safety, maintainability, and scalability in
          mind. We prioritize durable components and clear post-installation support
          so clients keep receiving value long after delivery.
        </p>
      </section>

      <CtaBanner
        title="Let us design your next successful project"
        description="Share your requirements and we will provide practical recommendations aligned with your budget and reliability goals."
      />
    </div>
  );
}
