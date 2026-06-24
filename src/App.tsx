import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  X,
} from "lucide-react";

type Screenshot = {
  src: string;
  alt: string;
  label: string;
};

const profile = {
  name: "Panajotis Cobo",
  title: "Software Engineer",
  location: "Greece",
  email: "panajotis.cobo@email.com",
  github: "https://github.com/Panajotc",
  linkedin: "https://www.linkedin.com/in/panajotis-cobo-972061205/",
};

const roles = [
  "Software Engineer",
  "Full Stack Developer",
  "Frontend Developer",
  "Web Developer",
  "Application Support Engineer",
  "Solutions Engineer",
];

const skills = [
  {
    group: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Vite", "Responsive UI"],
  },
  {
    group: "Backend",
    items: ["Laravel", "PHP", "REST APIs", "Authentication", "Authorization", "Role-based access"],
  },
  {
    group: "Databases",
    items: ["MySQL", "Schema design", "Filtering", "Sorting", "Pagination", "Reporting"],
  },
  {
    group: "Testing & Delivery",
    items: ["PHPUnit", "GitHub Actions", "CI/CD", "Code reviews", "Bug triage", "Documentation"],
  },
  {
    group: "Support & Business",
    items: ["Technical support", "Stakeholder communication", "Customer workflows", "Operations", "Problem solving"],
  },
];

const projects = [
  {
    name: "SupportHub",
    label: "Primary case study",
    summary:
      "A full-stack customer support platform that shows I can design business workflows, secure user access, and ship a complete application.",
    stack: ["Laravel", "PHP", "MySQL", "React", "TypeScript", "Vite", "Sanctum", "PHPUnit", "GitHub Actions"],
    features: [
      "Authentication and authorization",
      "Role-based users",
      "Ticket assignment and replies",
      "Status tracking and history",
      "Dashboard analytics",
      "Notifications and file attachments",
      "Filtering, sorting, and pagination",
      "REST APIs, automated tests, and CI/CD",
    ],
    challenge:
      "Built around a real support-team workflow: intake, ownership, communication, status visibility, and management reporting.",
    link: profile.github,
    featured: true,
    screenshots: [
      {
        src: "projects/supporthub-dashboard.png",
        alt: "SupportHub dashboard with support overview and recent activity",
        label: "Dashboard",
      },
      {
        src: "projects/supporthub-ticket.png",
        alt: "SupportHub ticket creation and filtering screen",
        label: "Tickets",
      },
      {
        src: "projects/supporthub-ticketdetails.png",
        alt: "SupportHub ticket detail page with assignment, status, and attachments",
        label: "Ticket detail",
      },
    ],
  },
  {
    name: "SuperMarket POS",
    label: "Business workflow build",
    summary:
      "A browser-based point-of-sale system focused on inventory accuracy, checkout speed, and practical reporting.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Barcode checkout",
      "Inventory and stock management",
      "Refunds and receipt generation",
      "Reports and CSV export",
      "Role-based users",
    ],
    challenge:
      "Turned retail operations into a simple, reliable interface for checkout, inventory updates, and reporting.",
    link: profile.github,
    featured: true,
    screenshots: [
      {
        src: "projects/pos-register.png",
        alt: "MarketLane POS register with product catalog and current sale panel",
        label: "Register",
      },
      {
        src: "projects/pos-inventory.png",
        alt: "MarketLane POS inventory table with stock controls",
        label: "Inventory",
      },
      {
        src: "projects/pos-reports.png",
        alt: "MarketLane POS reports dashboard with payment totals and low-stock alerts",
        label: "Reports",
      },
    ],
  },
  {
    name: "Medical Desk",
    label: "Scheduling platform",
    summary: "Doctor appointment scheduling system using Laravel, PHP, and MySQL.",
    stack: ["Laravel", "PHP", "MySQL"],
    features: ["Appointment workflows", "Database-backed scheduling", "Admin-friendly records"],
    challenge: "Organized patient and appointment data into a clearer scheduling flow.",
    link: profile.github,
  },
  {
    name: "React Native Marketplace App",
    label: "Mobile application",
    summary: "A marketplace app concept with authentication and API integration.",
    stack: ["React Native", "Authentication", "API integration"],
    features: ["Mobile UI", "Auth flow", "Remote data handling"],
    challenge: "Connected mobile screens to authenticated API-driven user journeys.",
    link: profile.github,
    screenshots: [
      {
        src: "projects/marketplace-welcome.png",
        alt: "React Native marketplace welcome screen with login and register actions",
        label: "Welcome",
      },
      {
        src: "projects/marketplace-listing-details.png",
        alt: "React Native marketplace feed with item cards and prices",
        label: "Feed",
      },
      {
        src: "projects/marketplace-create-listing.png",
        alt: "React Native marketplace create listing form with image, price, category, and post action",
        label: "Create listing",
      },
    ],
  },
];

const experience = [
  {
    role: "Software Engineer / Web Data Engineer",
    company: "Engage3, Powered by Dexi",
    detail:
      "Worked across software, web data, automation, and operational problem solving in a production business environment.",
  },
  {
    role: "Full Stack Web Developer",
    company: "New Media Communications",
    detail:
      "Built and maintained web applications, contributing across frontend, backend, database, and delivery work.",
  },
  {
    role: "Technical Support",
    company: "Municipality of Tirana",
    detail:
      "Solved user-facing technical issues, communicated with non-technical stakeholders, and supported public-sector operations.",
  },
  {
    role: "Operations Manager",
    company: "Mars Holding GmbH, Amazon Logistics Contractor",
    detail:
      "Managed daily operations, people, processes, and delivery constraints in a fast-moving logistics setting.",
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
} as const;

function SectionHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <motion.div {...fadeIn} className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-muted sm:text-lg">{text}</p>
    </motion.div>
  );
}

function Pill({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-line bg-white/[0.04] px-3 py-1 text-sm text-copy">
      {children}
    </span>
  );
}

function ProjectVisual({
  featured,
  screenshots,
  title = "Project interface",
  onOpenScreenshot,
}: {
  featured?: boolean;
  screenshots?: Screenshot[];
  title?: string;
  onOpenScreenshot?: (screenshot: Screenshot) => void;
}) {
  if (screenshots?.length) {
    const [primary, ...secondary] = screenshots;

    return (
      <div className="relative overflow-hidden rounded-lg border border-line bg-ink/80 p-3 shadow-glow">
        <div className="mb-3 flex items-center gap-2 border-b border-line pb-3">
          <span className="h-3 w-3 rounded-full bg-rose" />
          <span className="h-3 w-3 rounded-full bg-gold" />
          <span className="h-3 w-3 rounded-full bg-accent" />
          <span className="ml-3 truncate text-xs font-medium text-muted">{title}</span>
        </div>
        <button
          type="button"
          onClick={() => onOpenScreenshot?.(primary)}
          className="group block w-full overflow-hidden rounded-md border border-line bg-panel text-left focus:outline-none focus:ring-2 focus:ring-accent"
          aria-label={`Open ${primary.label} screenshot`}
        >
          <img
            src={primary.src}
            alt={primary.alt}
            className="aspect-[16/9] w-full object-cover object-top transition duration-300 group-hover:scale-[1.015]"
            loading="lazy"
          />
        </button>
        {secondary.length ? (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {secondary.map((shot) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => onOpenScreenshot?.(shot)}
                className="group overflow-hidden rounded-md border border-line bg-panel text-left focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label={`Open ${shot.label} screenshot`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="aspect-[16/9] w-full object-cover object-top opacity-92 transition hover:scale-[1.02] hover:opacity-100"
                  loading="lazy"
                />
                <span className="block border-t border-line px-3 py-2 text-xs font-medium text-muted">
                  {shot.label}
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-ink/80 p-3 shadow-glow">
      <div className="mb-3 flex items-center gap-2 border-b border-line pb-3">
        <span className="h-3 w-3 rounded-full bg-rose" />
        <span className="h-3 w-3 rounded-full bg-gold" />
        <span className="h-3 w-3 rounded-full bg-accent" />
        <span className="ml-3 h-3 flex-1 rounded-full bg-white/10" />
      </div>
      <div className="grid min-h-52 gap-3 md:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-md border border-line bg-panel p-3">
          <div className="mb-3 h-8 rounded bg-white/10" />
          <div className="space-y-2">
            <div className="h-3 rounded bg-accent/60" />
            <div className="h-3 w-4/5 rounded bg-white/10" />
            <div className="h-3 w-2/3 rounded bg-white/10" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <div className="h-16 rounded border border-line bg-white/[0.04]" />
            <div className="h-16 rounded border border-line bg-white/[0.04]" />
          </div>
        </div>
        <div className="rounded-md border border-line bg-panel p-3">
          <div className="mb-3 grid grid-cols-3 gap-2">
            <div className="h-9 rounded bg-accent/20" />
            <div className="h-9 rounded bg-gold/20" />
            <div className="h-9 rounded bg-white/[0.06]" />
          </div>
          <div className="space-y-2">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded border border-line bg-ink/60 p-2">
                <span className="h-7 w-7 rounded bg-white/10" />
                <span className="h-3 flex-1 rounded bg-white/10" />
                <span className={`h-3 w-12 rounded ${featured ? "bg-accent/70" : "bg-gold/70"}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [activeScreenshot, setActiveScreenshot] = useState<Screenshot | null>(null);

  useEffect(() => {
    if (!activeScreenshot) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveScreenshot(null);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [activeScreenshot]);

  return (
    <div className="relative min-h-screen overflow-hidden text-copy">
      <div className="noise pointer-events-none fixed inset-0 opacity-45" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/82 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3" aria-label="Panajotis Cobo home">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-sm font-bold text-ink">
              PC
            </span>
            <span className="hidden text-sm font-semibold text-white sm:inline">{profile.name}</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted md:flex">
            <a className="hover:text-white" href="#projects">
              Projects
            </a>
            <a className="hover:text-white" href="#experience">
              Experience
            </a>
            <a className="hover:text-white" href="#skills">
              Skills
            </a>
            <a className="hover:text-white" href="#contact">
              Contact
            </a>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-accent/50 bg-accent px-4 py-2 text-sm font-semibold text-ink transition hover:bg-accent/90"
          >
            <Mail size={16} />
            Contact
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3 py-2 text-sm text-muted">
              <MapPin size={16} className="text-accent" />
              Based in Greece
              <span className="h-1 w-1 rounded-full bg-muted" />
              Open to software, web, support, and solutions roles
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-2xl font-medium text-accent sm:text-3xl">{profile.title}</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Software engineer with professional experience in web development, technical support,
              automation, and business operations. I build practical applications that solve real-world
              problems and improve business workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-copy"
              >
                View Projects
                <ArrowUpRight size={17} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-accent/70"
              >
                Contact Me
                <Mail size={17} />
              </a>
              <a
                href="Panajotis-Cobo-CV.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold text-white transition hover:border-accent/70"
              >
                Download CV
                <Download size={17} />
              </a>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-muted">
              <a className="inline-flex items-center gap-2 hover:text-white" href={profile.github}>
                <Github size={18} />
                GitHub
              </a>
              <a className="inline-flex items-center gap-2 hover:text-white" href={profile.linkedin}>
                <Linkedin size={18} />
                LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="relative"
          >
            <div className="rounded-lg border border-line bg-panel/70 p-4 shadow-glow backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">Featured project</p>
                  <h2 className="text-2xl font-semibold text-white">SupportHub</h2>
                </div>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-sm font-medium text-accent">
                  Full stack
                </span>
              </div>
              <ProjectVisual
                featured
                title="SupportHub product screens"
                screenshots={projects[0].screenshots}
                onOpenScreenshot={setActiveScreenshot}
              />
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  ["Auth", "Secure users"],
                  ["Tickets", "Support workflow"],
                  ["CI/CD", "Tested delivery"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-line bg-white/[0.04] p-4">
                    <p className="text-sm text-muted">{label}</p>
                    <p className="mt-1 font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="border-y border-line bg-white/[0.025]">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 py-7 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Professional engineering experience", BriefcaseBusiness],
              ["Complete full-stack applications", Layers3],
              ["Support and stakeholder fluency", ShieldCheck],
              ["Business operations mindset", TerminalSquare],
            ].map(([text, Icon]) => (
              <div key={text as string} className="flex items-center gap-3 text-sm font-medium text-copy">
                <Icon className="text-accent" size={20} />
                {text as string}
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-5 py-20">
          <SectionHeader
            eyebrow="About"
            title="A practical engineer with support, software, and operations context"
            text="I am not presenting myself as a senior engineer. The strongest positioning is more valuable: I am a credible software engineer who has solved real technical and business problems, understands users, and can build complete applications."
          />
          <motion.div {...fadeIn} className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-lg border border-line bg-panel/70 p-6">
              <h3 className="text-xl font-semibold text-white">Interview signal</h3>
              <p className="mt-4 leading-8 text-muted">
                The portfolio emphasizes employable proof: production experience, project ownership,
                customer-facing communication, technical troubleshooting, and modern full-stack tools.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {roles.map((role) => (
                  <Pill key={role}>{role}</Pill>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Education", "Bachelor of Business Informatics"],
                ["Languages", "Albanian, English, Greek, German basic"],
                ["Strength", "Bridges technical and business problems"],
                ["Working style", "Clear, practical, accountable, user-aware"],
              ].map(([label, text]) => (
                <div key={label} className="rounded-lg border border-line bg-white/[0.035] p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-accent">{label}</p>
                  <p className="mt-3 text-lg font-semibold text-white">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="skills" className="bg-white/[0.025] px-5 py-20">
          <SectionHeader
            eyebrow="Skills"
            title="A stack that maps cleanly to the roles I want"
            text="The skills are grouped for fast recruiter scanning and for technical interviewers who want to understand where I can contribute immediately."
          />
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <motion.div
                key={skill.group}
                {...fadeIn}
                className="rounded-lg border border-line bg-panel/75 p-6 transition hover:border-accent/45"
              >
                <h3 className="text-xl font-semibold text-white">{skill.group}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <Pill key={item}>{item}</Pill>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-5 py-20">
          <SectionHeader
            eyebrow="Featured projects"
            title="Project proof that supports hiring decisions"
            text="SupportHub leads because it demonstrates the broadest role fit: product thinking, backend workflow, frontend execution, testing, CI/CD, and support-domain understanding."
          />
          <div className="space-y-6">
            {projects.map((project) => (
              <motion.article
                key={project.name}
                {...fadeIn}
                className={`grid gap-7 rounded-lg border p-5 transition hover:-translate-y-1 hover:border-accent/55 md:p-6 lg:grid-cols-[0.96fr_1.04fr] ${
                  project.featured
                    ? "border-accent/35 bg-panel/80 shadow-glow"
                    : "border-line bg-white/[0.03]"
                }`}
              >
                <ProjectVisual
                  featured={project.featured}
                  title={`${project.name} product screens`}
                  screenshots={project.screenshots}
                  onOpenScreenshot={setActiveScreenshot}
                />
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent/14 px-3 py-1 text-sm font-semibold text-accent">
                      {project.label}
                    </span>
                    {project.featured ? (
                      <span className="inline-flex items-center gap-1 text-sm text-gold">
                        <Sparkles size={15} />
                        Recruiter priority
                      </span>
                    ) : null}
                  </div>
                  <h3 className="text-3xl font-semibold text-white">{project.name}</h3>
                  <p className="mt-4 leading-8 text-muted">{project.summary}</p>
                  <div className="mt-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Features</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <div key={feature} className="flex gap-2 text-sm text-copy">
                          <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={16} />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 rounded-lg border border-line bg-ink/50 p-4">
                    <p className="text-sm font-semibold text-white">Challenge solved</p>
                    <p className="mt-2 text-sm leading-7 text-muted">{project.challenge}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <Pill key={item}>{item}</Pill>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-white"
                  >
                    View on GitHub
                    <ExternalLink size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="bg-white/[0.025] px-5 py-20">
          <SectionHeader
            eyebrow="Experience"
            title="A timeline with more than one kind of useful experience"
            text="My story is intentionally broader than code alone: software delivery, support, data work, stakeholder communication, and operations discipline all strengthen my role fit."
          />
          <div className="mx-auto max-w-4xl">
            {experience.map((item, index) => (
              <motion.div key={item.company} {...fadeIn} className="relative border-l border-line pb-8 pl-7">
                <span className="absolute -left-2 top-1 h-4 w-4 rounded-full border border-accent bg-ink" />
                <div className="rounded-lg border border-line bg-panel/75 p-5">
                  <p className="text-sm text-accent">0{index + 1}</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">{item.role}</h3>
                  <p className="mt-1 font-medium text-copy">{item.company}</p>
                  <p className="mt-3 leading-7 text-muted">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-20">
          <motion.div
            {...fadeIn}
            className="grid gap-8 rounded-lg border border-accent/35 bg-panel/80 p-6 shadow-glow md:p-8 lg:grid-cols-[1fr_0.8fr]"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Available for software, web, support, and solutions engineering conversations.
              </h2>
              <p className="mt-4 max-w-2xl leading-8 text-muted">
                I bring full-stack project work, production experience, customer-facing support,
                and business operations context. That combination is useful for teams that need builders who
                can also understand the problem behind the ticket.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-between rounded-lg bg-white px-5 py-4 font-semibold text-ink transition hover:bg-copy"
              >
                Email me
                <Mail size={18} />
              </a>
              <a
                href={profile.linkedin}
                className="inline-flex items-center justify-between rounded-lg border border-line px-5 py-4 font-semibold text-white transition hover:border-accent/70"
              >
                LinkedIn profile
                <Linkedin size={18} />
              </a>
              <a
                href={profile.github}
                className="inline-flex items-center justify-between rounded-lg border border-line px-5 py-4 font-semibold text-white transition hover:border-accent/70"
              >
                GitHub projects
                <Github size={18} />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {activeScreenshot ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeScreenshot.label}
          onClick={() => setActiveScreenshot(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="relative max-h-[92vh] w-full max-w-7xl overflow-hidden rounded-lg border border-line bg-panel shadow-glow"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">{activeScreenshot.label}</p>
                <p className="text-xs text-muted">Click outside or press Escape to close</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveScreenshot(null)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition hover:border-accent/70 hover:text-white"
                aria-label="Close screenshot"
              >
                <X size={18} />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-ink">
              <img
                src={activeScreenshot.src}
                alt={activeScreenshot.alt}
                className="mx-auto h-auto w-full max-w-none"
              />
            </div>
          </motion.div>
        </div>
      ) : null}
    </div>
  );
}

export { App };
