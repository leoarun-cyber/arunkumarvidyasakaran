import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Trophy,
  GraduationCap,
} from "lucide-react";

import profile from "@/assets/profile.jpg";
import { Nav } from "@/components/portfolio/Nav";
import { Section, SectionLabel, Pill } from "@/components/portfolio/Section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arunkumar Vidyasakaran — Cybersecurity-focused IT Student" },
      {
        name: "description",
        content:
          "Portfolio of Arunkumar Vidyasakaran, B.Tech IT student at SASTRA University building foundations in cybersecurity, network security and Linux.",
      },
      {
        property: "og:title",
        content: "Arunkumar Vidyasakaran — Cybersecurity-focused IT Student",
      },
      {
        property: "og:description",
        content:
          "Learning journey, skills, achievements and contact details of a B.Tech IT student focused on cybersecurity.",
      },
    ],
  }),
  component: Index,
});

const journey = [
  {
    title: "Cybersecurity Fundamentals",
    status: "Currently learning",
    body: "Building foundational knowledge through Google's cybersecurity certification courses.",
  },
  {
    title: "Network Security",
    status: "Building foundations",
    body: "Learning fundamental concepts related to networks, security, threats, and vulnerabilities.",
  },
  {
    title: "Kali Linux",
    status: "Exploring",
    body: "Currently exploring Kali Linux and learning how common cybersecurity tools work.",
  },
  {
    title: "Threat & Vulnerability Management",
    status: "Next up",
    body: "Developing foundational understanding of identifying, assessing, and managing security risks.",
  },
];

const skillGroups = [
  {
    title: "Programming",
    note: "Intermediate / foundational level",
    items: ["C", "C++", "Java", "Python"],
  },
  {
    title: "Cybersecurity",
    note: "Foundational, actively learning",
    items: [
      "Cybersecurity fundamentals",
      "Network security fundamentals",
      "Threat & vulnerability management fundamentals",
      "Security fundamentals",
      "Kali Linux",
      "Cybersecurity tools",
    ],
  },
  {
    title: "Computer Science",
    note: "Coursework & practice",
    items: ["Data Structures in C++", "Programming logic", "Problem solving"],
  },
  {
    title: "Robotics",
    note: "Hands-on prototyping",
    items: ["Basic robotics prototyping", "Line-following robots", "Hardware prototyping"],
  },
];

const exploring = [
  "Cybersecurity learning through Google",
  "Kali Linux exploration",
  "Cybersecurity fundamentals",
  "Data Structures in C++",
  "Programming practice",
  "Robotics & technical experimentation",
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Nav />

      <main>
        {/* Hero */}
        <section id="home" className="relative overflow-hidden scroll-mt-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -right-32 size-[36rem] rounded-full bg-lavender blur-3xl opacity-70"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pt-36 pb-20 md:grid-cols-[1.1fr_0.9fr] md:pt-44 md:pb-28">
            <div className="reveal">
              <SectionLabel>Cybersecurity · Information Technology</SectionLabel>
              <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-foreground sm:text-6xl">
                Building my foundation in <span className="text-primary">cybersecurity.</span>
              </h1>
              <p className="mt-4 text-lg font-semibold text-foreground">
                Arunkumar Vidyasakaran
                <span className="ml-2 font-medium text-muted-foreground">
                  · Cybersecurity-focused IT Student
                </span>
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                I'm a B.Tech Information Technology student at SASTRA University, currently building
                my foundations in cybersecurity, network security, Linux, threat and vulnerability
                management, and security fundamentals.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#journey"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:opacity-90 hover:shadow-lift"
                >
                  Explore My Journey
                </a>
                <a
                  href="https://github.com/leoarun-cyber"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  GitHub <ArrowUpRight className="size-4" />
                </a>
              </div>
              <a
                href="#about"
                className="mt-12 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-primary"
              >
                Explore <ArrowDown className="size-3.5" />
              </a>
            </div>

            <div className="reveal relative mx-auto w-full max-w-sm">
              <div
                aria-hidden
                className="absolute -inset-4 rounded-[2.5rem] border border-primary/25"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft">
                <img
                  src={profile}
                  alt="Portrait of Arunkumar Vidyasakaran"
                  width={1024}
                  height={1280}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <Section
          id="about"
          label="About"
          title="Early in the journey, serious about the direction."
          intro="I'm currently in the learning phase of my cybersecurity journey. My focus is on understanding the fundamentals before moving into more advanced areas. I'm building knowledge in network security, threat and vulnerability management, security fundamentals, Linux, and cybersecurity tools."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-surface p-8">
              <p className="text-base leading-relaxed text-muted-foreground">
                I'm pursuing a <span className="font-semibold text-foreground">B.Tech in Information
                Technology at SASTRA University (2025–2029)</span>, after completing my higher
                secondary education through the CBSE curriculum. Alongside coursework, I'm learning
                through Google's cybersecurity courses and independent exploration of Kali Linux.
              </p>
            </div>
            <ol className="card-surface space-y-6 p-8">
              {["CBSE", "B.Tech IT @ SASTRA University", "Cybersecurity Learning", "Future Projects"].map(
                (step, i) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                      {i + 1}
                    </span>
                    <span className="text-sm font-semibold text-foreground">{step}</span>
                  </li>
                ),
              )}
            </ol>
          </div>
        </Section>

        {/* Journey */}
        <Section
          id="journey"
          label="Learning Journey"
          title="What I'm learning right now."
          intro="An honest snapshot of where my cybersecurity foundations stand today."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {journey.map((j) => (
              <article key={j.title} className="card-surface p-8">
                <span className="rounded-full bg-secondary px-3 py-1 text-[0.68rem] font-bold tracking-[0.12em] text-secondary-foreground uppercase">
                  {j.status}
                </span>
                <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground">{j.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{j.body}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section
          id="skills"
          label="Skills"
          title="Skills at my current level."
          intro="Programming is at an intermediate/foundational level — these are the areas I actively work in."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.title} className="card-surface p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold tracking-tight text-foreground">{g.title}</h3>
                  <span className="text-xs font-medium text-muted-foreground">{g.note}</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <Pill key={i}>{i}</Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Achievement */}
        <Section
          id="achievement"
          label="Achievement"
          title="Competing — and winning — with hands-on builds."
        >
          <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
            <div className="card-surface p-8 md:p-10">
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <Trophy className="size-5" />
              </span>
              <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">
                1st Prize — DAKSH 2026 Robotics Competition
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Participated in the DAKSH 2026 robotics competition at SASTRA University and secured
                1st prize — along with a cash prize — while competing against senior students.
              </p>
            </div>
            <div className="card-surface p-8">
              <h4 className="text-sm font-bold tracking-[0.14em] text-primary uppercase">
                Hands-on robotics
              </h4>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Built and worked on basic robotics prototypes, including a line-following robot.
              </p>
            </div>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" label="Projects" title="Projects & What I'm Building Toward">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card-surface p-8 md:col-span-2">
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                Projects are coming.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                I'm currently focused on strengthening my foundations in cybersecurity, programming,
                Linux, and data structures before turning what I'm learning into practical projects.
                Each future project will document the problem solved, technologies, key features,
                cybersecurity concepts involved, plus GitHub and demo links.
              </p>
            </div>
            <div className="rounded-2xl border border-dashed border-border p-8">
              <p className="text-sm font-semibold text-foreground">Reserved</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A slot ready for my first cybersecurity project.
              </p>
            </div>
          </div>
        </Section>

        {/* Certifications + Education + Currently exploring */}
        <Section
          id="credentials"
          label="Credentials"
          title="Certifications, education, and what I'm exploring."
        >
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card-surface p-8">
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                Google Cybersecurity Certificate
              </h3>
              <p className="mt-2 text-sm font-medium text-primary">Google · Coursera</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Completed the Google Cybersecurity Certificate and continuing to build foundational
                cybersecurity knowledge through Google's cybersecurity learning pathway.
              </p>
            </div>

            <div className="card-surface p-8">
              <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <GraduationCap className="size-5" />
              </span>
              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                    2025–2029
                  </p>
                  <p className="mt-1 text-base font-bold text-foreground">
                    B.Tech Information Technology
                  </p>
                  <p className="text-sm text-muted-foreground">SASTRA University</p>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                    Completed
                  </p>
                  <p className="mt-1 text-base font-bold text-foreground">
                    Higher Secondary Education
                  </p>
                  <p className="text-sm text-muted-foreground">CBSE Curriculum</p>
                </div>
              </div>
            </div>

            <div className="card-surface p-8">
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                Currently Exploring
              </h3>
              <ul className="mt-5 space-y-3">
                {exploring.map((e) => (
                  <li key={e} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
          <div className="card-surface p-10 md:p-16">
            <SectionLabel>Contact</SectionLabel>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Let's connect.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              I'm currently learning, building, and looking for opportunities to grow in technology
              and cybersecurity.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <a
                href="mailto:saiarunvidya@gmail.com"
                className="group rounded-2xl border border-border p-6 transition-colors hover:border-primary"
              >
                <Mail className="size-5 text-primary" />
                <p className="mt-4 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  Email
                </p>
                <p className="mt-1 text-sm font-semibold break-all text-foreground group-hover:text-primary">
                  saiarunvidya@gmail.com
                </p>
              </a>
              <a
                href="https://github.com/leoarun-cyber"
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-border p-6 transition-colors hover:border-primary"
              >
                <Github className="size-5 text-primary" />
                <p className="mt-4 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  GitHub
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground group-hover:text-primary">
                  leoarun-cyber
                </p>
              </a>
              <a
                href="https://www.linkedin.com/in/arunkumar-vidyasakaran-82a157364/"
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-border p-6 transition-colors hover:border-primary"
              >
                <Linkedin className="size-5 text-primary" />
                <p className="mt-4 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  LinkedIn
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground group-hover:text-primary">
                  Arunkumar Vidyasakaran
                </p>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.7rem] font-extrabold tracking-[0.22em] text-foreground">
              ARUNKUMAR VIDYASAKARAN
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              IT Student · Cybersecurity Enthusiast
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:items-end">
            <div className="flex items-center gap-5 text-sm font-medium text-muted-foreground">
              <a
                href="https://github.com/leoarun-cyber"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-primary"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/arunkumar-vidyasakaran-82a157364/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-primary"
              >
                LinkedIn
              </a>
              <a
                href="mailto:saiarunvidya@gmail.com"
                className="transition-colors hover:text-primary"
              >
                Email
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Arunkumar Vidyasakaran. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
