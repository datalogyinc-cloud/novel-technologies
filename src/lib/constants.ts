export const company = {
  name: "Novel Technologies",
  shortName: "Novel",
  tagline: "Transforming enterprises through technology and innovation.",
  email: "noveltechnologies@yahoo.com",
  phone: "+91 9890657232",
  address: "506, Girish heights, nr. Bharat talkies, lic chowk, nagpur - 440001",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/careers", label: "Careers" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;

/** Footer quick links — ordered for readability (header nav unchanged) */
export const footerQuickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/careers", label: "Careers" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    title: "Cloud & Infrastructure",
    description:
      "Enterprise cloud migration, hybrid infrastructure, and managed services built for scale, security, and reliability.",
  },
  {
    title: "AI & Machine Learning",
    description:
      "Applied AI solutions, intelligent automation, and data analytics that drive measurable business outcomes.",
  },
  {
    title: "Product Engineering",
    description:
      "Full-cycle software development—from architecture and UX design through deployment and continuous improvement.",
  },
  {
    title: "Cybersecurity",
    description:
      "Risk assessment, compliance frameworks, and security operations to protect your critical digital assets.",
  },
  {
    title: "Digital Transformation",
    description:
      "Modernization of legacy systems, process automation, and enterprise-wide digital strategy execution.",
  },
  {
    title: "Consulting & Strategy",
    description:
      "Technology advisory, IT roadmaps, and executive consulting for complex enterprise decisions.",
  },
];

export const industries = [
  {
    title: "Banking & Financial Services",
    description: "Secure, compliant platforms for banking, insurance, and capital markets.",
  },
  {
    title: "Healthcare & Life Sciences",
    description: "Digital health records, clinical systems, and regulatory-ready solutions.",
  },
  {
    title: "Retail & Consumer",
    description: "Omnichannel commerce, supply chain, and customer experience platforms.",
  },
  {
    title: "Manufacturing",
    description: "Smart factory, IoT integration, and operational excellence systems.",
  },
  {
    title: "Energy & Utilities",
    description: "Grid modernization, asset management, and sustainability analytics.",
  },
  {
    title: "Public Sector",
    description: "Citizen services, government IT modernization, and secure infrastructure.",
  },
];

export const clients = [
  "GlobalBank",
  "MedCore Health",
  "RetailOne",
  "AutoTech Industries",
  "EnergyGrid Corp",
  "GovConnect",
];

export const values = [
  {
    title: "Customer Centricity",
    description:
      "We place our clients at the center of every engagement, delivering solutions aligned to their strategic priorities.",
  },
  {
    title: "Integrity & Trust",
    description:
      "Transparent communication, ethical practices, and long-term partnerships define how we operate.",
  },
  {
    title: "Excellence in Delivery",
    description:
      "Rigorous quality standards and proven methodologies ensure consistent, on-time project outcomes.",
  },
  {
    title: "Innovation with Purpose",
    description:
      "We adopt emerging technologies thoughtfully—always in service of real business value.",
  },
];

export const jobs = [
  {
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Nagpur, India",
    type: "Full-time",
  },
  {
    title: "Machine Learning Engineer",
    department: "AI Lab",
    location: "Nagpur, India",
    type: "Full-time",
  },
  {
    title: "DevOps / Platform Engineer",
    department: "Infrastructure",
    location: "Nagpur, India",
    type: "Full-time",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Nagpur, India",
    type: "Full-time",
  },
  {
    title: "PHP Developer",
    department: "Engineering",
    location: "Nagpur, India",
    type: "Full-time",
  },
  {
    title: "Engineering Intern",
    department: "Engineering",
    location: "Nagpur, India",
    type: "Internship",
  },
];

export const insights = [
  {
    title: "Building Resilient Cloud Architectures in 2026",
    excerpt:
      "Lessons from migrating enterprise workloads to multi-region, auto-healing infrastructure.",
    date: "May 12, 2026",
    category: "Cloud",
  },
  {
    title: "Responsible AI: A Practical Framework",
    excerpt:
      "How we embed ethics, transparency, and human oversight into every ML deployment.",
    date: "Apr 28, 2026",
    category: "AI",
  },
  {
    title: "Why Security Belongs in the Sprint",
    excerpt:
      "Shifting left on security without slowing down your engineering velocity.",
    date: "Apr 3, 2026",
    category: "Security",
  },
  {
    title: "The CIO's Guide to Legacy Modernization",
    excerpt:
      "A phased approach to replacing aging systems while keeping business operations running smoothly.",
    date: "Mar 18, 2026",
    category: "Engineering",
  },
  {
    title: "Generative AI in the Enterprise: Beyond the Hype",
    excerpt:
      "Identifying high-value use cases for LLMs in customer service, knowledge management, and code generation.",
    date: "Mar 5, 2026",
    category: "AI",
  },
  {
    title: "Zero Trust Architecture: Where to Start",
    excerpt:
      "Practical first steps for organizations moving from perimeter-based security to identity-centric models.",
    date: "Feb 20, 2026",
    category: "Security",
  },
  {
    title: "Optimizing Cloud Spend Without Sacrificing Performance",
    excerpt:
      "FinOps strategies that helped our clients reduce infrastructure costs by up to 35% in the first year.",
    date: "Feb 6, 2026",
    category: "Cloud",
  },
  {
    title: "Platform Engineering: Building Developer Experience at Scale",
    excerpt:
      "How internal developer platforms accelerate delivery and reduce cognitive load for engineering teams.",
    date: "Jan 22, 2026",
    category: "Engineering",
  },
  {
    title: "Data Mesh vs. Data Lakehouse: Choosing the Right Architecture",
    excerpt:
      "Comparing modern data strategies for organizations struggling with siloed analytics and governance.",
    date: "Jan 8, 2026",
    category: "Cloud",
  },
];

export const stats = [
  { value: "2+", label: "Clients" },
  { value: "2", label: "Countries" },
  { value: "15+", label: "Consultants" },
  { value: "98%", label: "Client Retention" },
];

export const homeImages = {
  hero: {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
    alt: "IT professionals collaborating on a project in a modern office",
  },
  teamMeeting: {
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
    alt: "Technology consultants in a strategy meeting",
  },
  developer: {
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
    alt: "Software engineer working at her desk",
  },
  aiInnovation: {
    src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    alt: "Abstract visualization representing artificial intelligence and neural networks",
  },
  remoteTeam: {
    src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
    alt: "IT team reviewing code on multiple monitors",
  },
} as const;
