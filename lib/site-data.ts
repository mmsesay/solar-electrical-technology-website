export const company = {
  name: "Solar electrical technology and engineering solution Inc Liberia",
  email: "SolarelectricalETS128@gmail.com",
  phonePrimary: "+231 880 542 383",
  phoneSecondary: "+231 776 811 761",
  phoneHrefPrimary: "tel:+231880542383",
  phoneHrefSecondary: "tel:+231776811761",
  address: "RIA Highway, Kende Town, Monrovia, Liberia",
  tagLine:
    "Powering urban and rural Liberia with solar, construction, and dependable electrical solutions.",
  mission:
    "To deliver reliable solar power, full-scope construction, and safe electrical work—including residential wiring, industrial wiring, and complete electricity solutions—through quality craftsmanship and responsive support.",
  vision:
    "A Liberia powered by clean, reliable, and affordable solar electricity with resilient systems and trusted long-term service.",
  whatsappNumber: "231880542383",
  whatsappLink:
    "https://wa.me/231880542383?text=Hello%20Solar%20electrical%20technology%20and%20engineering%20solution%20Inc%20Liberia%2C%20I%20would%20like%20to%20request%20a%20solar%20consultation.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    slug: "solar-design-consultancy",
    title: "Solar Design & Consultancy",
    description:
      "Custom system planning based on your energy usage, roof profile, budget, and growth needs.",
    icon: "design",
    details: [
      "Energy demand assessment and usage profiling",
      "Load calculations and component sizing",
      "Proposal documentation with practical budget alignment",
      "Design recommendations for system scalability",
    ],
  },
  {
    slug: "installation-integration",
    title: "Installation & Integration",
    description:
      "Professional installation of panels, inverters, batteries, and safe integration with electrical systems.",
    icon: "installation",
    details: [
      "Panel mounting and electrical wiring with safety standards",
      "Battery and inverter setup for stable output",
      "Integration with existing electrical infrastructure",
      "Commissioning tests and handover guidance",
    ],
  },
  {
    slug: "maintenance-repairs",
    title: "Maintenance & Repairs",
    description:
      "Preventive maintenance, diagnostics, and repairs that keep your system reliable year-round.",
    icon: "maintenance",
    details: [
      "Scheduled preventive checks and cleaning",
      "Fault detection, diagnostics, and corrective repairs",
      "Performance troubleshooting for low output issues",
      "Component replacement advisory based on condition",
    ],
  },
  {
    slug: "after-sales-technical-support",
    title: "After-Sales Technical Support",
    description:
      "Fast technical assistance, follow-up checks, and practical user guidance after installation.",
    icon: "support",
    details: [
      "Remote and on-site support pathways",
      "Follow-up inspections after deployment",
      "Client team orientation and system usage guidance",
      "Rapid response support planning for critical systems",
    ],
  },
  {
    slug: "component-supply",
    title: "Component Supply",
    description:
      "Supply of selected solar and electrical components to support high-performance installations.",
    icon: "supply",
    details: [
      "Access to vetted components suitable for local conditions",
      "Compatibility guidance for replacement and upgrades",
      "Technical recommendations for quality procurement decisions",
      "Support for planned expansions and retrofits",
    ],
  },
  {
    slug: "institutional-energy-solutions",
    title: "Institutional Energy Solutions",
    description:
      "End-to-end support for schools, NGOs, and commercial facilities requiring dependable power.",
    icon: "institution",
    details: [
      "Site planning for schools, NGOs, and critical facilities",
      "Load-priority architecture for operational continuity",
      "Maintenance planning with stakeholder reporting",
      "Long-term reliability support and optimization",
    ],
  },
  {
    slug: "construction-services",
    title: "Construction Services",
    description:
      "Full-scope construction support—we handle everything from site works and building construction to finishing, ready for use and long-term durability.",
    icon: "construction",
    details: [
      "New builds, extensions, renovations, and structural works",
      "Site preparation, foundations, roofing, and finishing",
      "Coordination of civil, structural, and electrical trades on one project",
      "Practical planning and delivery aligned with your timeline and budget",
    ],
  },
  {
    slug: "residential-wiring",
    title: "Residential Wiring",
    description:
      "Safe electrical wiring for homes, apartments, and housing projects—from new installs to upgrades and rewiring.",
    icon: "residential",
    details: [
      "Complete house wiring layouts and circuit design",
      "Distribution boards, outlets, lighting, and appliance circuits",
      "Rewiring older homes and adding capacity for modern loads",
      "Testing, labeling, and handover with clear safety guidance",
    ],
  },
  {
    slug: "industrial-wiring",
    title: "Industrial Wiring",
    description:
      "Heavy-duty electrical installations for workshops, factories, warehouses, and commercial facilities that need reliable power under load.",
    icon: "industrial",
    details: [
      "Power distribution for machinery, motors, and production equipment",
      "Panel boards, protective devices, and cable containment systems",
      "Industrial lighting, outlets, and dedicated equipment circuits",
      "Installations built for demanding loads and operational continuity",
    ],
  },
  {
    slug: "electrical-power-solutions",
    title: "Electrical & Power Solutions",
    description:
      "Complete electricity services—connections, repairs, upgrades, and power infrastructure to keep homes and businesses running safely.",
    icon: "electrical",
    details: [
      "Electrical fault finding, repairs, and system upgrades",
      "Grid connections, metering, switching, and backup power integration",
      "Lighting, outlets, generators, and facility electrical maintenance",
      "Safety inspections and recommendations for efficient power use",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const focusAreas = [
  "Residential customers needing dependable home power and wiring",
  "Businesses and commercial entities requiring stable operations",
  "Construction and building projects from groundworks to completion",
  "Industrial sites, workshops, and factories needing heavy-duty wiring",
  "Schools, institutions, and community organizations",
  "NGOs and organizations managing mission-critical facilities",
];

export const galleryPhotos = [
  {
    src: "/solaretes_photos/091275fc-565d-4434-8b24-056bc0a2a50d.JPG",
    alt: "Technician installing solar panels on a rooftop in Liberia",
    caption: "Rooftop solar panel installation",
  },
  {
    src: "/solaretes_photos/36249fee-f4b1-467b-b21e-4412c481d72e.JPG",
    alt: "Solar technicians wiring an electrical control enclosure on site",
    caption: "On-site electrical integration",
  },
  {
    src: "/solaretes_photos/58098718-8e45-462b-b2ec-3a02a4c6d551.JPG",
    alt: "Large-scale solar panel array mounted on a steel support structure",
    caption: "Commercial solar array structure",
  },
  {
    src: "/solaretes_photos/0f92312b-4fe7-469c-91ad-45dddd39b4e4.JPG",
    alt: "Completed indoor solar inverter and battery storage installation",
    caption: "Indoor inverter and battery setup",
  },
  {
    src: "/solaretes_photos/3398c657-4abf-4d13-a4c5-1d5e0871937c.JPG",
    alt: "Technician standing beside a wall-mounted solar inverter and battery bank",
    caption: "Residential backup power system",
  },
  {
    src: "/solaretes_photos/236a84a2-78ec-4334-86e1-e7149e9e8f76.JPG",
    alt: "Team members reviewing solar battery equipment in a warehouse facility",
    caption: "Equipment staging and quality checks",
  },
];

export const coreValues = [
  "Quality & Safety",
  "Reliability",
  "Integrity",
  "Customer Support",
  "Innovation & Improvement",
  "Sustainability & Long-Term Value",
  "Local Capacity Building",
];

export const faqItems = [
  {
    question: "Do you install systems for both homes and businesses?",
    answer:
      "Yes. We design and install systems for homes, offices, schools, and commercial facilities based on each site's energy demand.",
  },
  {
    question: "How long does installation usually take?",
    answer:
      "Small residential systems can be completed quickly, while larger institutional projects may require multiple phases. We provide a timeline after site assessment.",
  },
  {
    question: "Do you provide support after installation?",
    answer:
      "Yes. We provide post-installation technical support, inspections, and maintenance recommendations to keep systems performing reliably.",
  },
  {
    question: "Can you help upgrade an existing solar setup?",
    answer:
      "Absolutely. We evaluate your current setup, identify bottlenecks, and recommend practical upgrades for better performance and reliability.",
  },
  {
    question: "Do you offer maintenance contracts?",
    answer:
      "Yes. We provide maintenance plans for routine checks, cleaning, electrical inspections, and preventive servicing.",
  },
  {
    question: "Do you handle construction projects?",
    answer:
      "Yes. We provide full-scope construction services—from site works and building construction through finishing—so you can work with one team on your project.",
  },
  {
    question: "Can you do residential and industrial wiring?",
    answer:
      "Yes. We install and upgrade residential wiring for homes and housing projects, and industrial wiring for workshops, factories, warehouses, and commercial facilities.",
  },
];
