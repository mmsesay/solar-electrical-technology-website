export const company = {
  name: "Solar Electrical Engineering & Technology Solution, Inc",
  shortName: "Solar Electrical ETS",
  email: "SolarelectricalETS128@gmail.com",
  phonePrimary: "+231 880 542 383",
  phoneSecondary: "+231 776 811 761",
  phoneHrefPrimary: "tel:+231880542383",
  phoneHrefSecondary: "tel:+231776811761",
  address: "RIA Highway, Kende Town, Monrovia, Liberia",
  tagLine:
    "Powering urban and rural Liberia with clean, reliable solar solutions.",
  mission:
    "To provide reliable solar power and electrical engineering solutions through safe installations, quality components, and responsive technical support.",
  vision:
    "A Liberia powered by clean, reliable, and affordable solar electricity with resilient systems and trusted long-term service.",
  whatsappNumber: "231880542383",
  whatsappLink:
    "https://wa.me/231880542383?text=Hello%20Solar%20Electrical%20ETS%2C%20I%20would%20like%20to%20request%20a%20solar%20consultation.",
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
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const focusAreas = [
  "Residential customers needing dependable home power",
  "Businesses and commercial entities requiring stable operations",
  "Schools, institutions, and community organizations",
  "NGOs and organizations managing mission-critical facilities",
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
];
