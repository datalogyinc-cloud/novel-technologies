import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "html-app");
const assetsDir = path.join(outDir, "assets");
const env = await loadEnvFile(path.join(root, ".env.local"));
const contactFormEndpoint =
  process.env.CONTACT_FORM_ENDPOINT ||
  env.CONTACT_FORM_ENDPOINT ||
  "";

const company = {
  name: "Novel Technologies",
  shortName: "Novel",
  tagline: "Transforming enterprises through technology and innovation.",
  email: "noveltechnologies@yahoo.com",
  phone: "+91 9890657232",
  address:
    "506, Girish heights, nr. Bharat talkies, lic chowk, nagpur - 440001",
};

const navLinks = [
  { href: "index.html", label: "Home", key: "home" },
  { href: "about.html", label: "About Us", key: "about" },
  { href: "services.html", label: "Services", key: "services" },
  { href: "careers.html", label: "Careers", key: "careers" },
  { href: "insights.html", label: "Insights", key: "insights" },
  { href: "contact.html", label: "Contact", key: "contact" },
];

const footerQuickLinks = navLinks.filter((link) => link.key !== "home");

const services = [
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
      "Full-cycle software development-from architecture and UX design through deployment and continuous improvement.",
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

const industries = [
  {
    title: "Banking & Financial Services",
    description:
      "Secure, compliant platforms for banking, insurance, and capital markets.",
  },
  {
    title: "Healthcare & Life Sciences",
    description:
      "Digital health records, clinical systems, and regulatory-ready solutions.",
  },
  {
    title: "Retail & Consumer",
    description:
      "Omnichannel commerce, supply chain, and customer experience platforms.",
  },
  {
    title: "Manufacturing",
    description:
      "Smart factory, IoT integration, and operational excellence systems.",
  },
  {
    title: "Energy & Utilities",
    description:
      "Grid modernization, asset management, and sustainability analytics.",
  },
  {
    title: "Public Sector",
    description:
      "Citizen services, government IT modernization, and secure infrastructure.",
  },
];

const clients = [
  "GlobalBank",
  "MedCore Health",
  "RetailOne",
  "AutoTech Industries",
  "EnergyGrid Corp",
  "GovConnect",
];

const values = [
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
      "We adopt emerging technologies thoughtfully-always in service of real business value.",
  },
];

const jobs = [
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

const insights = [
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

const stats = [
  { value: "2+", label: "Clients" },
  { value: "2", label: "Countries" },
  { value: "15+", label: "Consultants" },
  { value: "98%", label: "Client Retention" },
];

const homeImages = {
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
};

const timeline = [
  { year: "2018", event: "Founded in Nagpur with a team of five engineers." },
  {
    year: "2020",
    event: "Expanded cloud and AI practices; reached 2+ enterprise clients.",
  },
  {
    year: "2022",
    event: "Established global delivery centers across 2 countries.",
  },
  {
    year: "2024",
    event: "Launched Landry and Arcari Online Shop for our International Clients.",
  },
  {
    year: "2026",
    event: "Launched Indivites a luxury platform for South Asian weddings for our International Clients.",
  },
];

const serviceProcess = [
  {
    step: "01",
    title: "Assess & Strategize",
    description:
      "We evaluate your current state, define objectives, and develop a technology roadmap aligned to business goals.",
  },
  {
    step: "02",
    title: "Design & Plan",
    description:
      "Architecture, solution design, and project planning with clear milestones, governance, and risk mitigation.",
  },
  {
    step: "03",
    title: "Implement & Deliver",
    description:
      "Agile execution with transparent reporting, quality assurance, and stakeholder engagement throughout.",
  },
  {
    step: "04",
    title: "Optimize & Support",
    description:
      "Continuous improvement, managed services, and knowledge transfer for long-term operational excellence.",
  },
];

const careerPerks = [
  {
    title: "Global Opportunities",
    description:
      "Work with teams across 2 countries in a collaborative, inclusive environment.",
  },
  {
    title: "Learning & Development",
    description:
      "$3,000 annual budget for certifications, courses, and professional conferences.",
  },
  {
    title: "Comprehensive Benefits",
    description:
      "Medical, dental, vision, life insurance, and mental health support for you and your family.",
  },
  {
    title: "Performance Rewards",
    description:
      "Competitive compensation, annual bonuses, and equity participation for full-time roles.",
  },
  {
    title: "Flexible Work",
    description:
      "Remote-first culture with flexible schedules and hybrid options where applicable.",
  },
  {
    title: "Modern Workplace",
    description:
      "Latest tools, equipment stipends, and ergonomic home office support.",
  },
];

const pages = [
  {
    file: "index.html",
    key: "home",
    title: `${company.name} - ${company.tagline}`,
    description:
      "Novel Technologies is a global IT services and consulting company delivering digital transformation, cloud, AI, and enterprise solutions.",
    body: homePage(),
  },
  {
    file: "about.html",
    key: "about",
    title: `About Us | ${company.name}`,
    description:
      "Learn about Novel Technologies-our mission, values, leadership, and global presence in IT services and consulting.",
    body: aboutPage(),
  },
  {
    file: "services.html",
    key: "services",
    title: `Services | ${company.name}`,
    description:
      "Cloud, AI, product engineering, cybersecurity, and digital transformation services from Novel Technologies.",
    body: servicesPage(),
  },
  {
    file: "careers.html",
    key: "careers",
    title: `Careers | ${company.name}`,
    description:
      "Join Novel Technologies. Explore career opportunities in engineering, consulting, design, and more.",
    body: careersPage(),
  },
  {
    file: "insights.html",
    key: "insights",
    title: `Insights | ${company.name}`,
    description:
      "Thought leadership on cloud, AI, security, and enterprise technology from Novel Technologies.",
    body: insightsPage(),
  },
  {
    file: "contact.html",
    key: "contact",
    title: `Contact | ${company.name}`,
    description:
      "Contact Novel Technologies for IT consulting, project inquiries, and partnership opportunities.",
    body: contactPage(),
  },
  {
    file: "privacy.html",
    key: "privacy",
    title: `Privacy Policy | ${company.name}`,
    description:
      "Privacy Policy for Novel Technology - how we collect, use, and protect your information.",
    body: privacyPage(),
  },
  {
    file: "terms.html",
    key: "terms",
    title: `Terms of Use | ${company.name}`,
    description:
      "Terms of Use for the Novel Technology website and services.",
    body: termsPage(),
  },
  {
    file: "cookie-policy.html",
    key: "cookies",
    title: `Cookie Policy | ${company.name}`,
    description:
      "Cookie Policy for Novel Technology - how we use cookies on our website.",
    body: cookiePage(),
  },
];

const styles = `
:root {
  --background: #ffffff;
  --foreground: #1a1a1a;
  --muted: #5c6670;
  --border: #dde3ea;
  --surface: #f4f6f9;
  --primary: #005792;
  --primary-dark: #003d66;
  --primary-light: #e8f2fa;
  --accent: #0073cf;
  --shadow: 0 16px 40px rgba(0, 61, 102, 0.12);
  --radius: 18px;
  --max-width: 1200px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea {
  font: inherit;
}

.container {
  width: min(var(--max-width), calc(100% - 2rem));
  margin: 0 auto;
}

.section {
  padding: 4.5rem 0;
}

.section-surface {
  background: var(--surface);
}

.section-primary {
  background: var(--primary);
  color: #fff;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--border);
}

.topbar {
  display: none;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
}

.topbar .container {
  display: flex;
  justify-content: flex-end;
  gap: 1.5rem;
  padding: 0.5rem 0;
  font-size: 0.78rem;
  color: var(--muted);
}

.topbar a:hover,
.nav-link:hover,
.footer-link:hover {
  color: var(--primary);
}

.header-main .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 4.75rem;
  gap: 1rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  background: var(--primary);
  color: #fff;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.brand-name {
  display: block;
  font-weight: 800;
  font-size: 1.05rem;
}

.brand-subtitle {
  display: block;
  color: var(--muted);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 0.2rem;
}

.header-cta {
  display: none;
}

.nav-link {
  position: relative;
  padding: 0.85rem 1rem;
  color: var(--foreground);
  font-size: 0.95rem;
  font-weight: 600;
}

.nav-link.active {
  color: var(--primary);
}

.nav-link.active::after {
  content: "";
  position: absolute;
  left: 1rem;
  right: 1rem;
  bottom: 0;
  height: 2px;
  background: var(--primary);
}

.mobile-toggle {
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--border);
  background: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.mobile-menu {
  display: none;
  border-top: 1px solid var(--border);
  background: #fff;
}

.mobile-menu.open {
  display: block;
}

.mobile-menu .container {
  display: grid;
  padding: 1rem 0 1.25rem;
}

.mobile-link {
  padding: 0.95rem 0.25rem;
  border-bottom: 1px solid var(--border);
  font-weight: 600;
}

.mobile-link.active {
  color: var(--primary);
}

.hero-grid {
  display: grid;
}

.hero-copy {
  padding: 4.5rem 0;
}

.eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--primary);
}

.eyebrow.light {
  color: rgba(255, 255, 255, 0.72);
}

.hero-title,
.page-hero h1,
.section-heading h2 {
  margin: 0.75rem 0 0;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.hero-title {
  font-size: clamp(2.4rem, 5vw, 4.5rem);
}

.hero-text,
.section-heading p,
.legal-copy,
.muted {
  color: var(--muted);
}

.hero-text {
  max-width: 40rem;
  margin-top: 1.5rem;
  font-size: 1.05rem;
}

.button-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-top: 2rem;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 3rem;
  padding: 0.85rem 1.5rem;
  border-radius: 0.2rem;
  border: 1px solid transparent;
  font-weight: 700;
  transition: 0.2s ease;
}

.button.primary {
  background: var(--primary);
  color: #fff;
}

.button.primary:hover {
  background: var(--primary-dark);
}

.button.secondary {
  background: #fff;
  color: var(--primary);
  border-color: var(--primary);
}

.button.secondary:hover {
  background: var(--primary-light);
}

.button.outline {
  background: #fff;
  color: var(--foreground);
  border-color: var(--border);
}

.button.outline:hover {
  color: var(--primary);
  border-color: var(--primary);
}

.button.white {
  background: #fff;
  color: var(--primary);
}

.hero-media {
  position: relative;
  min-height: 25rem;
  overflow: hidden;
}

.hero-media img,
.cover-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay,
.cta-overlay {
  position: absolute;
  inset: 0;
}

.hero-overlay {
  background: linear-gradient(to top, rgba(0, 87, 146, 0.92), rgba(0, 87, 146, 0.32), transparent);
}

.hero-quote {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 2rem;
  color: #fff;
}

.hero-quote blockquote {
  margin: 0;
  padding-left: 1rem;
  border-left: 4px solid rgba(255, 255, 255, 0.55);
}

.stats-grid,
.card-grid,
.mini-grid,
.positions-list,
.insights-grid,
.contact-grid,
.cta-row {
  display: grid;
  gap: 1.5rem;
}

.stats-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.stat-value {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
}

.card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: 0 0 0 rgba(0, 0, 0, 0);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: #b8c9d9;
  box-shadow: var(--shadow);
}

.card.pad {
  padding: 1.6rem;
}

.card-title {
  margin: 0.75rem 0 0;
  font-size: 1.1rem;
}

.section-heading {
  max-width: 44rem;
  margin-bottom: 2.5rem;
}

.section-heading h2 {
  font-size: clamp(2rem, 4vw, 3rem);
}

.team-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.team-gallery figure {
  margin: 0;
  overflow: hidden;
}

.team-gallery .image-frame {
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.team-gallery figcaption {
  padding: 0.9rem 1rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: 600;
}

.link-arrow {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--primary);
  font-weight: 700;
}

.link-arrow::after {
  content: "->";
}

.link-arrow:hover {
  gap: 0.65rem;
}

.clients-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem 3rem;
  color: rgba(26, 26, 26, 0.42);
  font-size: 1.2rem;
  font-weight: 700;
}

.cta-banner {
  position: relative;
  overflow: hidden;
}

.cta-banner .cover-image {
  position: absolute;
  inset: 0;
}

.cta-overlay {
  background: rgba(0, 87, 146, 0.9);
}

.cta-content {
  position: relative;
  padding: 4.5rem 0;
  color: #fff;
}

.page-hero {
  border-bottom: 4px solid var(--accent);
}

.page-hero .container {
  padding: 4rem 0;
}

.page-hero h1 {
  font-size: clamp(2.3rem, 4vw, 4rem);
  color: #fff;
}

.page-hero p {
  max-width: 42rem;
  margin-top: 1.25rem;
  color: rgba(255, 255, 255, 0.84);
  font-size: 1.05rem;
}

.timeline-item {
  display: grid;
  gap: 1rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--border);
}

.timeline-item:first-child {
  border-top: 1px solid var(--border);
}

.timeline-year {
  color: var(--primary);
  font-size: 1.8rem;
  font-weight: 800;
}

.positions-board {
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: #fff;
}

.positions-header {
  display: none;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 0.9rem 1.5rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.76rem;
  font-weight: 700;
}

.position-row {
  display: grid;
  gap: 1rem;
  padding: 1.5rem;
  border-bottom: 1px solid var(--border);
}

.position-row:last-child {
  border-bottom: 0;
}

.job-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-top: 0.45rem;
  color: var(--muted);
  font-size: 0.95rem;
}

.job-type {
  color: var(--primary);
  font-weight: 700;
}

.pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border);
}

.pill {
  padding: 0.7rem 1rem;
  border: 1px solid var(--border);
  background: #fff;
  cursor: pointer;
  font-weight: 600;
}

.pill.active {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}

.pill small {
  opacity: 0.75;
}

.insight-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.insight-accent {
  height: 0.5rem;
  background: var(--primary);
}

.insight-card .content {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.5rem;
}

.insight-footer {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
}

.insights-group {
  margin-bottom: 3rem;
}

.insights-group-header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: end;
  margin-bottom: 1.25rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.contact-grid {
  align-items: start;
}

.form-stack {
  display: grid;
  gap: 1rem;
}

.form-grid {
  display: grid;
  gap: 1rem;
}

.field label {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 0.95rem;
  font-weight: 700;
}

.field input,
.field textarea {
  width: 100%;
  border: 1px solid var(--border);
  background: #fff;
  padding: 0.9rem 1rem;
  color: var(--foreground);
}

.field input:focus,
.field textarea:focus {
  outline: 1px solid var(--primary);
  border-color: var(--primary);
}

.field textarea {
  resize: vertical;
  min-height: 10rem;
}

.form-alert {
  display: none;
  padding: 0.9rem 1rem;
  border-radius: 0.4rem;
  font-size: 0.95rem;
}

.form-alert.show {
  display: block;
}

.form-alert.error {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.form-alert.success {
  background: var(--primary-light);
  color: var(--foreground);
  border: 1px solid rgba(0, 87, 146, 0.18);
}

.legal-shell {
  max-width: 52rem;
}

.legal-shell .muted {
  font-weight: 600;
}

.legal-section {
  margin-top: 2.2rem;
}

.legal-section h2 {
  margin: 0;
  font-size: 1.45rem;
}

.legal-subsection h3 {
  margin-bottom: 0.5rem;
}

.legal-list {
  padding-left: 1.35rem;
}

.site-footer {
  background: var(--primary-dark);
  color: #fff;
}

.footer-grid {
  display: grid;
  gap: 2rem;
  padding: 4rem 0 2rem;
}

.footer-copy,
.footer-link,
.footer-note {
  color: rgba(255, 255, 255, 0.72);
}

.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}

.newsletter-form input {
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  padding: 0.85rem 1rem;
}

.newsletter-form input::placeholder {
  color: rgba(255, 255, 255, 0.42);
}

.footer-bottom {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: space-between;
  padding: 1.75rem 0 3rem;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.footer-legal {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (min-width: 768px) {
  .topbar {
    display: block;
  }

  .stats-grid,
  .mini-grid,
  .card-grid.cols-2,
  .form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .footer-bottom {
    flex-direction: row;
    align-items: center;
  }

  .newsletter-form {
    flex-direction: row;
  }

  .position-row {
    grid-template-columns: 1fr auto;
    align-items: center;
  }

  .positions-header {
    display: grid;
    grid-template-columns: 1fr auto;
  }
}

@media (min-width: 900px) {
  .hero-grid,
  .contact-grid,
  .cta-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
  }

  .card-grid.cols-3,
  .insights-grid,
  .footer-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .desktop-nav {
    display: flex;
  }

  .header-cta {
    display: inline-flex;
  }

  .mobile-toggle {
    display: none;
  }

  .hero-grid {
    grid-template-columns: 1.04fr 0.96fr;
  }

  .card-grid.cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .card-grid.cols-3,
  .insights-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .contact-grid {
    grid-template-columns: 0.85fr 1.15fr;
  }
}
`;

const appJs = `
const SITE_CONFIG = window.SITE_CONFIG || {};

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initInsightsFilter();
  initContactForm();
  initNewsletterForms();
});

function initMobileMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.innerHTML = open ? closeIcon() : menuIcon();
  });
}

function initInsightsFilter() {
  const root = document.querySelector("[data-insights-root]");
  if (!root) return;

  const pills = [...root.querySelectorAll("[data-category]")];
  const groups = [...root.querySelectorAll("[data-group]")];
  const cards = [...root.querySelectorAll("[data-card-category]")];

  const update = (category) => {
    pills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === category);
      pill.setAttribute("aria-pressed", String(pill.dataset.category === category));
    });

    groups.forEach((group) => {
      const show = category === "All" || group.dataset.group === category;
      group.hidden = !show;
    });

    cards.forEach((card) => {
      const show = category === "All" || card.dataset.cardCategory === category;
      if (category === "All") {
        card.hidden = false;
        return;
      }
      card.hidden = !show;
    });
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => update(pill.dataset.category || "All"));
  });

  root.querySelectorAll("[data-view-category]").forEach((button) => {
    button.addEventListener("click", () => update(button.dataset.viewCategory || "All"));
  });
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const alert = form.querySelector("[data-form-alert]");
  const submit = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const endpoint = SITE_CONFIG.contactFormEndpoint;

    if (!endpoint) {
      showAlert(alert, "error", "Contact form is not configured. Add a backend endpoint in html-app/assets/config.js.");
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const message = String(formData.get("message") || "").trim();

    submit.disabled = true;
    submit.textContent = "Sending...";
    showAlert(alert, "", "");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          botcheck: ""
        })
      });

      const raw = await response.text();
      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        throw new Error("Email service returned an unexpected response. Check your Web3Forms domain settings.");
      }

      if (!data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      form.reset();
      showAlert(alert, "success", "Thank you for reaching out. Your message has been sent successfully.");
    } catch (error) {
      showAlert(alert, "error", error instanceof Error ? error.message : "Failed to send message.");
    } finally {
      submit.disabled = false;
      submit.textContent = "Submit Inquiry";
    }
  });
}

function initNewsletterForms() {
  document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = form.querySelector('input[type="email"]');
      if (email) email.value = "";
      window.alert("Newsletter signup is a static placeholder in the HTML export. Connect it to your preferred email service.");
    });
  });
}

function showAlert(node, type, message) {
  if (!node) return;
  node.className = "form-alert";
  if (!message) {
    node.textContent = "";
    return;
  }
  node.classList.add("show", type);
  node.textContent = message;
}

function menuIcon() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
}

function closeIcon() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>';
}
`;

const configJs = `
window.SITE_CONFIG = {
  contactFormEndpoint: ${JSON.stringify(contactFormEndpoint)}
};
`;

await fs.rm(outDir, { recursive: true, force: true });
await fs.mkdir(assetsDir, { recursive: true });
await fs.writeFile(path.join(assetsDir, "styles.css"), styles.trimStart());
await fs.writeFile(path.join(assetsDir, "app.js"), appJs.trimStart());
await fs.writeFile(path.join(assetsDir, "config.js"), configJs.trimStart());

for (const page of pages) {
  await fs.writeFile(
    path.join(outDir, page.file),
    renderDocument(page.title, page.description, page.key, page.body)
  );
}

console.log(`HTML export created in ${path.relative(root, outDir)}`);

function renderDocument(title, description, pageKey, body) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="stylesheet" href="./assets/styles.css" />
  </head>
  <body>
    ${header(pageKey)}
    <main>${body}</main>
    ${footer()}
    <script src="./assets/config.js"></script>
    <script src="./assets/app.js"></script>
  </body>
</html>
`;
}

function header(pageKey) {
  const desktopLinks = navLinks
    .map((link) => {
      const active = link.key === pageKey ? " active" : "";
      return `<a class="nav-link${active}" href="./${link.href}">${escapeHtml(link.label)}</a>`;
    })
    .join("");

  const mobileLinks = navLinks
    .map((link) => {
      const active = link.key === pageKey ? " active" : "";
      return `<a class="mobile-link${active}" href="./${link.href}">${escapeHtml(link.label)}</a>`;
    })
    .join("");

  return `
    <header class="site-header">
      <div class="topbar">
        <div class="container">
          <a href="./careers.html">Careers</a>
          <a href="./insights.html">News & Insights</a>
          <a href="./contact.html">Contact Us</a>
        </div>
      </div>
      <div class="header-main">
        <div class="container">
          <a class="brand" href="./index.html" aria-label="${escapeHtml(company.name)} home">
            <span class="brand-mark">NT</span>
            <span>
              <span class="brand-name">${escapeHtml(company.name)}</span>
              <span class="brand-subtitle">IT Services & Consulting</span>
            </span>
          </a>
          <nav class="desktop-nav" aria-label="Primary">
            ${desktopLinks}
          </nav>
          <a class="button primary header-cta" href="./contact.html">Request a Consultation</a>
          <button class="mobile-toggle" type="button" aria-label="Open menu" aria-expanded="false" data-menu-toggle>${menuIconSvg()}</button>
        </div>
      </div>
      <nav class="mobile-menu" aria-label="Mobile" data-mobile-menu>
        <div class="container">
          ${mobileLinks}
          <a class="button primary" href="./contact.html" style="margin-top:1rem;">Request a Consultation</a>
        </div>
      </nav>
    </header>
  `;
}

function footer() {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <section>
            <div class="brand">
              <span class="brand-mark" style="background:#fff;color:var(--primary);">NT</span>
              <span class="brand-name">${escapeHtml(company.name)}</span>
            </div>
            <p class="footer-copy" style="margin-top:1rem;">${escapeHtml(company.tagline)}</p>
          </section>
          <section>
            <h3>Quick Links</h3>
            <div style="display:grid;gap:0.6rem;margin-top:1rem;">
              ${footerQuickLinks
                .map(
                  (link) =>
                    `<a class="footer-link" href="./${link.href}">${escapeHtml(link.label)}</a>`
                )
                .join("")}
            </div>
          </section>
          <section>
            <h3>Contact</h3>
            <div class="footer-copy" style="display:grid;gap:0.6rem;margin-top:1rem;">
              <a class="footer-link" href="mailto:${escapeHtml(company.email)}">${escapeHtml(company.email)}</a>
              <span>${escapeHtml(company.phone)}</span>
              <span>${escapeHtml(company.address)}</span>
            </div>
          </section>
          <section>
            <h3>Newsletter</h3>
            <p class="footer-copy" style="margin-top:1rem;">Subscribe for industry insights and company updates.</p>
            <form class="newsletter-form" data-newsletter-form>
              <input type="email" placeholder="Email address" aria-label="Email address" required />
              <button class="button white" type="submit">Subscribe</button>
            </form>
          </section>
        </div>
        <div class="footer-bottom">
          <p class="footer-note">© ${year} ${escapeHtml(company.name)}. All rights reserved.</p>
          <div class="footer-legal">
            <a class="footer-link" href="./privacy.html">Privacy Policy</a>
            <a class="footer-link" href="./terms.html">Terms of Use</a>
            <a class="footer-link" href="./cookie-policy.html">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function pageHero(eyebrow, title, description) {
  return `
    <section class="page-hero section-primary">
      <div class="container">
        ${eyebrow ? `<p class="eyebrow light">${escapeHtml(eyebrow)}</p>` : ""}
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(description)}</p>
      </div>
    </section>
  `;
}

function sectionHeading(eyebrow, title, description = "") {
  return `
    <div class="section-heading">
      ${eyebrow ? `<p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ""}
      <h2>${escapeHtml(title)}</h2>
      ${description ? `<p>${escapeHtml(description)}</p>` : ""}
    </div>
  `;
}

function button(href, label, variant = "primary") {
  return `<a class="button ${variant}" href="${href}">${escapeHtml(label)}</a>`;
}

function homePage() {
  const teamGallery = [
    {
      ...homeImages.teamMeeting,
      caption: "Collaborative consulting sessions",
    },
    {
      ...homeImages.developer,
      caption: "Expert engineers at work",
    },
    {
      ...homeImages.aiInnovation,
      caption: "AI and machine learning solutions",
    },
    {
      ...homeImages.remoteTeam,
      caption: "Global delivery centers",
    },
  ];

  return `
    <section>
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">Global IT Services & Consulting</p>
          <h1 class="hero-title">Transforming enterprises through technology and innovation</h1>
          <p class="hero-text">${escapeHtml(company.name)} helps organizations navigate digital transformation with proven expertise in cloud, AI, cybersecurity, and enterprise software engineering.</p>
          <div class="button-row">
            ${button("./contact.html", "Request a Consultation")}
            ${button("./services.html", "Explore Our Services", "outline")}
          </div>
        </div>
        <div class="hero-media">
          <img src="${homeImages.hero.src}" alt="${escapeHtml(homeImages.hero.alt)}" />
          <div class="hero-overlay"></div>
          <div class="hero-quote">
            <blockquote>
              <p>Technology is at the heart of every business transformation. We help you lead with confidence.</p>
              <footer style="margin-top:0.75rem;color:rgba(255,255,255,0.75);">- ${escapeHtml(company.name)} Leadership</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-primary">
      <div class="container">
        <div class="stats-grid">
          ${stats
            .map(
              (stat) => `
                <div>
                  <p class="stat-value">${escapeHtml(stat.value)}</p>
                  <p style="margin:0;color:rgba(255,255,255,0.74);">${escapeHtml(stat.label)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container hero-grid" style="gap:2.5rem;">
        <div>
          ${sectionHeading("Our People", "15+ IT professionals driving client success", "Our consultants, engineers, and architects bring deep technical expertise and industry knowledge to every engagement-on-site, remote, and across global delivery centers.")}
          ${button("./careers.html", "Join Our Team", "secondary")}
        </div>
        <div class="team-gallery">
          ${teamGallery
            .map(
              (photo) => `
                <figure class="card">
                  <div class="image-frame">
                    <img src="${photo.src}" alt="${escapeHtml(photo.alt)}" class="cover-image" />
                  </div>
                  <figcaption>${escapeHtml(photo.caption)}</figcaption>
                </figure>
              `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHeading("Our Services", "Comprehensive technology solutions for enterprise growth", "We deliver end-to-end services across the technology stack, from strategy and design to implementation and managed operations.")}
        <div class="card-grid cols-3">
          ${services
            .map(
              (service, index) => `
                <article class="card pad">
                  <span style="font-size:1.9rem;font-weight:800;color:rgba(0,87,146,0.22);">${String(index + 1).padStart(2, "0")}</span>
                  <h3 class="card-title">${escapeHtml(service.title)}</h3>
                  <p class="muted">${escapeHtml(service.description)}</p>
                  <a class="link-arrow" href="./services.html">Learn more</a>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        ${sectionHeading("Industries", "Deep domain expertise across sectors", "We understand the unique challenges of your industry and deliver tailored solutions that meet regulatory, operational, and customer demands.")}
        <div class="card-grid cols-3">
          ${industries
            .map(
              (industry) => `
                <div class="card pad" style="border-left:4px solid var(--primary);">
                  <h3 style="margin:0;">${escapeHtml(industry.title)}</h3>
                  <p class="muted">${escapeHtml(industry.description)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" style="border-top:1px solid var(--border);border-bottom:1px solid var(--border);">
      <div class="container">
        <p class="eyebrow" style="text-align:center;color:var(--muted);margin-bottom:2rem;">Trusted by leading organizations</p>
        <div class="clients-row">${clients
          .map((client) => `<span>${escapeHtml(client)}</span>`)
          .join("")}</div>
      </div>
    </section>

    <section class="cta-banner">
      <img class="cover-image" src="${homeImages.teamMeeting.src}" alt="" aria-hidden="true" />
      <div class="cta-overlay"></div>
      <div class="container cta-content">
        <div class="cta-row">
          <div>
            <h2 style="margin:0;font-size:clamp(2rem,4vw,3rem);">Partner with us to accelerate your digital journey</h2>
            <p style="margin-top:1rem;color:rgba(255,255,255,0.84);">Connect with our consultants to discuss your business objectives and explore how we can help you achieve them.</p>
          </div>
          <div style="display:flex;justify-content:flex-start;align-items:center;">
            ${button("./contact.html", "Contact Our Team", "white")}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;align-items:end;">
          ${sectionHeading("Insights", "Latest perspectives", "Research, thought leadership, and practical guidance from our experts.")}
          <a class="link-arrow" href="./insights.html" style="margin-bottom:2.5rem;">View all insights</a>
        </div>
        <div class="insights-grid">
          ${insights
            .slice(0, 3)
            .map((post) => insightCard(post))
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function aboutPage() {
  return `
    ${pageHero("About Us", "Building lasting partnerships through technology excellence", "For over eight years, Novel Technologies has helped enterprises navigate complexity and unlock value through strategic IT consulting and delivery.")}
    <section class="section">
      <div class="container hero-grid" style="gap:2rem;align-items:start;">
        <div>
          <h2 style="margin-top:0;font-size:2rem;">Who we are</h2>
          <div class="muted" style="display:grid;gap:1rem;">
            <p>Novel Technologies is an IT services and consulting company headquartered in Nagpur. We partner with organizations across banking, retail and manufacturing to deliver transformative technology solutions.</p>
            <p>Our approach combines deep industry knowledge with technical excellence. We employ proven methodologies, global delivery capabilities, and a commitment to quality that ensures every engagement delivers measurable business outcomes.</p>
          </div>
          <div style="margin-top:2rem;">${button("./contact.html", "Partner With Us")}</div>
        </div>
        <div class="mini-grid">
          ${stats
            .map(
              (stat) => `
                <div class="card pad" style="text-align:center;">
                  <p style="margin:0;font-size:2rem;font-weight:800;color:var(--primary);">${escapeHtml(stat.value)}</p>
                  <p class="muted" style="margin:0.3rem 0 0;">${escapeHtml(stat.label)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="section section-surface">
      <div class="container">
        ${sectionHeading("Our Values", "The principles that guide our work")}
        <div class="card-grid cols-2">
          ${values
            .map(
              (value) => `
                <div class="card pad">
                  <div style="width:3rem;height:0.25rem;background:var(--primary);"></div>
                  <h3 class="card-title">${escapeHtml(value.title)}</h3>
                  <p class="muted">${escapeHtml(value.description)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        ${sectionHeading("Leadership", "Experienced leaders driving our mission")}
        <div class="card pad" style="text-align:center;">
          <p class="muted" style="margin:0;">Leadership profiles are not populated in the current source app. This static export keeps the section ready for future team members.</p>
        </div>
      </div>
    </section>
    <section class="section section-surface">
      <div class="container">
        ${sectionHeading("Our History", "A track record of growth")}
        ${timeline
          .map(
            (item) => `
              <div class="timeline-item">
                <span class="timeline-year">${escapeHtml(item.year)}</span>
                <p class="muted" style="margin:0;">${escapeHtml(item.event)}</p>
              </div>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function servicesPage() {
  return `
    ${pageHero("Services", "End-to-end technology services for the enterprise", "From advisory and implementation to managed operations, we provide the full spectrum of IT capabilities your organization needs.")}
    <section class="section">
      <div class="container">
        <div class="card-grid cols-3">
          ${services
            .map(
              (service, index) => `
                <article class="card pad">
                  <span style="font-size:0.9rem;font-weight:800;color:var(--primary);">${String(index + 1).padStart(2, "0")}</span>
                  <h3 class="card-title">${escapeHtml(service.title)}</h3>
                  <p class="muted">${escapeHtml(service.description)}</p>
                  <a class="link-arrow" href="./contact.html">Discuss this service</a>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="section section-surface">
      <div class="container">
        ${sectionHeading("Delivery Methodology", "A structured approach to every engagement")}
        <div class="card-grid cols-4">
          ${serviceProcess
            .map(
              (item) => `
                <div style="border-top:4px solid var(--primary);padding-top:1rem;">
                  <span style="font-size:2rem;font-weight:800;color:rgba(0,87,146,0.2);">${escapeHtml(item.step)}</span>
                  <h3 class="card-title">${escapeHtml(item.title)}</h3>
                  <p class="muted">${escapeHtml(item.description)}</p>
                </div>
              `
            )
            .join("")}
        </div>
        <div style="margin-top:2rem;">${button("./contact.html", "Schedule a Discovery Call")}</div>
      </div>
    </section>
  `;
}

function careersPage() {
  return `
    ${pageHero("Careers", "Build your career at the forefront of enterprise technology", "Join a team of 15+ professionals who are shaping the future of IT services and consulting for global organizations.")}
    <section class="section">
      <div class="container">
        ${sectionHeading("Why Novel Technologies", "An employer of choice for technology professionals")}
        <div class="card-grid cols-3">
          ${careerPerks
            .map(
              (perk) => `
                <div class="card pad">
                  <h3 style="margin:0;">${escapeHtml(perk.title)}</h3>
                  <p class="muted">${escapeHtml(perk.description)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="section section-surface">
      <div class="container">
        ${sectionHeading("Open Positions", "Current opportunities", "Explore our open roles below. For general inquiries, visit our contact page.")}
        <div class="positions-board">
          <div class="positions-header">
            <span>Position</span>
            <span>Action</span>
          </div>
          ${jobs
            .map(
              (job) => `
                <div class="position-row">
                  <div>
                    <h3 style="margin:0;">${escapeHtml(job.title)}</h3>
                    <div class="job-meta">
                      <span>${escapeHtml(job.department)}</span>
                      <span>${escapeHtml(job.location)}</span>
                      <span class="job-type">${escapeHtml(job.type)}</span>
                    </div>
                  </div>
                  <a class="button secondary" href="./contact.html">Apply Now</a>
                </div>
              `
            )
            .join("")}
        </div>
        <div class="card pad" style="margin-top:2rem;text-align:center;border-style:dashed;">
          <p class="muted" style="margin:0;">Don't see a role that fits? We welcome speculative applications.</p>
          <div style="margin-top:1rem;">${button("./contact.html", "Submit Your Resume", "secondary")}</div>
        </div>
      </div>
    </section>
  `;
}

function insightsPage() {
  const categories = ["All", "Cloud", "AI", "Security", "Engineering"];
  return `
    ${pageHero("Insights", "Research and perspectives from our experts", "Browse by topic-Cloud, AI, Security, Engineering-or explore all of our latest thinking in one place.")}
    <section class="section">
      <div class="container" data-insights-root>
        <div class="pill-row">
          ${categories
            .map((category) => {
              const count =
                category === "All"
                  ? insights.length
                  : insights.filter((post) => post.category === category).length;
              return `<button class="pill${category === "All" ? " active" : ""}" type="button" data-category="${category}" aria-pressed="${category === "All"}">${category} <small>(${count})</small></button>`;
            })
            .join("")}
        </div>

        ${["Cloud", "AI", "Security", "Engineering"]
          .map((category) => {
            const posts = insights.filter((post) => post.category === category);
            return `
              <section class="insights-group" data-group="${category}">
                <div class="insights-group-header">
                  <div>
                    <h2 style="margin:0;">${category}</h2>
                    <p class="muted" style="margin:0.35rem 0 0;">${posts.length} article${posts.length === 1 ? "" : "s"}</p>
                  </div>
                  <button type="button" class="link-arrow" data-view-category="${category}" style="background:none;border:0;padding:0;cursor:pointer;">View all ${category}</button>
                </div>
                <div class="insights-grid">
                  ${posts.map((post) => insightCard(post)).join("")}
                </div>
              </section>
            `;
          })
          .join("")}

        <p class="muted" style="text-align:center;margin-top:2.5rem;">Additional articles will be published regularly. Subscribe via our footer newsletter.</p>
      </div>
    </section>
  `;
}

function contactPage() {
  return `
    ${pageHero("Contact Us", "We look forward to hearing from you", "Whether you have a project in mind or want to learn more about our services, our team is ready to assist.")}
    <section class="section">
      <div class="container contact-grid">
        <div style="display:grid;gap:1.5rem;">
          <div>
            <h2 style="margin:0;">Get in touch</h2>
            <p class="muted">For business inquiries, RFP submissions, or general questions, please use the form or contact details below.</p>
          </div>
          <div style="display:grid;gap:1rem;">
            <div>
              <p class="eyebrow" style="color:var(--muted);margin:0;">Email</p>
              <a href="mailto:${escapeHtml(company.email)}" style="color:var(--primary);font-weight:700;">${escapeHtml(company.email)}</a>
            </div>
            <div>
              <p class="eyebrow" style="color:var(--muted);margin:0;">Contact Number</p>
              <p style="margin:0;">${escapeHtml(company.phone)}</p>
            </div>
            <div>
              <p class="eyebrow" style="color:var(--muted);margin:0;">Headquarters</p>
              <p style="margin:0;">${escapeHtml(company.address)}</p>
            </div>
          </div>
          <div class="card pad">
            <h3 style="margin-top:0;">Business Hours</h3>
            <p class="muted">Monday - Friday, 9:00 AM - 6:00 PM (IST)</p>
            <p class="muted">For urgent matters, please email with "URGENT" in the subject line.</p>
          </div>
        </div>
        <div class="card pad">
          <h2 style="margin-top:0;">Send us a message</h2>
          <form class="form-stack" data-contact-form>
            <div class="form-alert" data-form-alert></div>
            <input class="visually-hidden" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" />
            <div class="form-grid">
              <div class="field">
                <label for="name">Full Name *</label>
                <input id="name" name="name" type="text" placeholder="Jane Doe" required />
              </div>
              <div class="field">
                <label for="email">Business Email *</label>
                <input id="email" name="email" type="email" placeholder="jane@company.com" required />
              </div>
            </div>
            <div class="field">
              <label for="company-field">Organization</label>
              <input id="company-field" name="company" type="text" placeholder="Company name" />
            </div>
            <div class="field">
              <label for="message">How can we help? *</label>
              <textarea id="message" name="message" placeholder="Describe your requirements or inquiry..." required></textarea>
            </div>
            <div>
              <button class="button primary" type="submit">Submit Inquiry</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `;
}

function privacyPage() {
  return legalPage(
    "Privacy Policy",
    "How Novel Technology collects, uses, and safeguards your personal information.",
    "June 2026",
    `
      ${legalSection(
        "1. Introduction",
        "<p>Welcome to Novel Technology (\"Company,\" \"we,\" \"our,\" or \"us\"). We respect your privacy and are committed to protecting your personal information.</p><p>This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.</p>"
      )}
      ${legalSection(
        "2. Information We Collect",
        "<p>We may collect the following information:</p>" +
          legalSubsection("Personal Information", legalList(["Full name", "Email address", "Phone number", "Company name", "Address", "Any information submitted through contact forms"])) +
          legalSubsection("Technical Information", legalList(["IP address", "Browser type", "Device information", "Operating system", "Website usage statistics"]))
      )}
      ${legalSection("3. How We Use Your Information", "<p>We use your information to:</p>" + legalList(["Provide our services", "Respond to inquiries", "Improve website performance", "Communicate with clients", "Send service updates", "Enhance user experience", "Maintain website security"]))}
      ${legalSection("4. Sharing of Information", "<p>Novel Technology does not sell or rent your personal information.</p><p>We may share information with:</p>" + legalList(["Service providers", "Payment processors", "Legal authorities when required by law", "Business partners involved in service delivery"]))}
      ${legalSection("5. Data Security", "<p>We implement appropriate security measures to protect your information from unauthorized access, alteration, disclosure, or destruction.</p>")}
      ${legalSection("6. Third-Party Services", "<p>Our website may contain links to third-party websites. We are not responsible for their privacy practices.</p>")}
      ${legalSection("7. Your Rights", "<p>Depending on your location, you may have the right to:</p>" + legalList(["Access your personal data", "Correct inaccurate information", "Request deletion of your data", "Withdraw consent", "Object to processing"]))}
      ${legalSection("8. Changes to This Policy", "<p>We may update this Privacy Policy periodically. Changes will be posted on this page.</p>")}
      ${legalSection("9. Contact Us", `<p>For privacy-related questions, contact:</p><p><strong>Novel Technology</strong></p><p>Email: <a href="mailto:${escapeHtml(company.email)}" style="color:var(--primary);font-weight:700;">${escapeHtml(company.email)}</a></p>`)}
    `
  );
}

function termsPage() {
  return legalPage(
    "Terms of Use",
    "Terms and conditions governing your use of the Novel Technology website.",
    "June 2026",
    `
      ${legalSection("1. Acceptance of Terms", "<p>By accessing or using the Novel Technology website, you agree to be bound by these Terms of Use.</p><p>If you do not agree, please do not use the website.</p>")}
      ${legalSection("2. Use of Website", "<p>You agree to:</p>" + legalList(["Use the website lawfully", "Provide accurate information", "Respect intellectual property rights", "Avoid unauthorized access to systems"]) + "<p>You must not:</p>" + legalList(["Upload malicious software", "Attempt to hack the website", "Interfere with website functionality", "Use the website for illegal activities"]))}
      ${legalSection("3. Intellectual Property", "<p>All content on this website, including:</p>" + legalList(["Text", "Graphics", "Logos", "Images", "Software", "Designs"]) + "<p>is owned by or licensed to Novel Technology and protected by applicable intellectual property laws.</p>")}
      ${legalSection("4. Service Information", "<p>Information on this website is provided for general informational purposes only.</p><p>We reserve the right to modify or discontinue services without notice.</p>")}
      ${legalSection("5. Disclaimer", "<p>The website is provided \"as is\" and \"as available.\"</p><p>Novel Technology makes no warranties regarding:</p>" + legalList(["Accuracy of information", "Availability of services", "Error-free operation"]))}
      ${legalSection("6. Limitation of Liability", "<p>To the maximum extent permitted by law, Novel Technology shall not be liable for:</p>" + legalList(["Indirect damages", "Loss of profits", "Data loss", "Business interruption"]) + "<p>arising from use of the website or services.</p>")}
      ${legalSection("7. Indemnification", "<p>You agree to indemnify and hold harmless Novel Technology from claims resulting from your violation of these Terms.</p>")}
      ${legalSection("8. Termination", "<p>We reserve the right to suspend or terminate access to the website at our discretion.</p>")}
      ${legalSection("9. Governing Law", "<p>These Terms shall be governed by the laws of India.</p><p>Any disputes shall be subject to the jurisdiction of the courts located in India.</p>")}
      ${legalSection("10. Contact Information", `<p><strong>Novel Technology</strong></p><p>Email: <a href="mailto:${escapeHtml(company.email)}" style="color:var(--primary);font-weight:700;">${escapeHtml(company.email)}</a></p>`)}
    `
  );
}

function cookiePage() {
  return legalPage(
    "Cookie Policy",
    "How Novel Technology uses cookies and similar technologies on our website.",
    "June 2026",
    `
      ${legalSection("1. What Are Cookies?", "<p>Cookies are small text files stored on your device when you visit a website.</p><p>They help us improve website functionality and user experience.</p>")}
      ${legalSection("2. Types of Cookies We Use", legalSubsection("Essential Cookies", "<p>These cookies are necessary for:</p>" + legalList(["Website operation", "Security", "User authentication", "Form submissions"])) + legalSubsection("Analytics Cookies", "<p>These help us understand:</p>" + legalList(["Visitor behavior", "Traffic sources", "Popular pages", "Website performance"])) + legalSubsection("Functional Cookies", "<p>These remember:</p>" + legalList(["User preferences", "Language settings", "Saved information"])) + legalSubsection("Marketing Cookies", "<p>These may be used to:</p>" + legalList(["Deliver relevant advertisements", "Measure advertising effectiveness"])))}
      ${legalSection("3. Managing Cookies", "<p>Most browsers allow you to:</p>" + legalList(["View cookies", "Delete cookies", "Block cookies", "Receive notifications when cookies are used"]) + "<p>Disabling certain cookies may affect website functionality.</p>")}
      ${legalSection("4. Third-Party Cookies", "<p>We may use third-party services such as:</p>" + legalList(["Google Analytics", "Advertising platforms", "Social media integrations"]) + "<p>These services may place cookies on your device.</p>")}
      ${legalSection("5. Updates to This Policy", "<p>We may update this Cookie Policy periodically.</p>")}
      ${legalSection("6. Contact Us", `<p>Questions regarding cookies may be directed to:</p><p><strong>Novel Technology</strong></p><p>Email: <a href="mailto:${escapeHtml(company.email)}" style="color:var(--primary);font-weight:700;">${escapeHtml(company.email)}</a></p>`)}
    `
  );
}

function legalPage(title, description, updated, content) {
  return `
    ${pageHero("", title, description)}
    <section class="section">
      <div class="container legal-shell">
        <p class="muted">Last Updated: ${escapeHtml(updated)}</p>
        <div class="legal-copy">${content}</div>
      </div>
    </section>
  `;
}

function legalSection(title, content) {
  return `<section class="legal-section"><h2>${escapeHtml(title)}</h2><div class="muted">${content}</div></section>`;
}

function legalSubsection(title, content) {
  return `<div class="legal-subsection"><h3>${escapeHtml(title)}</h3><div class="muted">${content}</div></div>`;
}

function legalList(items) {
  return `<ul class="legal-list">${items
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("")}</ul>`;
}

function insightCard(post) {
  return `
    <article class="card insight-card" data-card-category="${escapeHtml(post.category)}">
      <div class="insight-accent"></div>
      <div class="content">
        <span class="eyebrow">${escapeHtml(post.category)}</span>
        <h3 class="card-title">${escapeHtml(post.title)}</h3>
        <p class="muted">${escapeHtml(post.excerpt)}</p>
        <div class="insight-footer">
          <time class="muted" style="font-size:0.82rem;">${escapeHtml(post.date)}</time>
          <span class="link-arrow">Read article</span>
        </div>
      </div>
    </article>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function menuIconSvg() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
}

async function loadEnvFile(filePath) {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const pairs = {};

    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;

      const separator = trimmed.indexOf("=");
      if (separator === -1) continue;

      const key = trimmed.slice(0, separator).trim();
      let value = trimmed.slice(separator + 1).trim();

      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      pairs[key] = value;
    }

    return pairs;
  } catch {
    return {};
  }
}
