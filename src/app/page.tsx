"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef, useCallback } from "react";
import dynamic from "next/dynamic";

const ThreeBackground = dynamic(
  () => import("@/components/ThreeBackground"),
  { ssr: false }
);

/* ─── DATA ─────────────────────────────────────────────── */

const skills = {
  languages: ["Java", "Python", "C"],
  frameworks: [
    "Spring Boot",
    "Spring MVC",
    "Spring Security",
    "Spring AI",
    "JPA/Hibernate",
    "Querydsl",
    "Angular",
  ],
  architecture: [
    "Microservices",
    "Distributed Systems",
    "REST API Design",
    "System Design",
    "Database Design",
    "Software Design Patterns",
  ],
  messaging: ["Apache Kafka", "Redis"],
  databases: ["PostgreSQL", "MySQL", "Oracle DB"],
  cloud: ["Docker", "Git", "CI/CD"],
  tools: ["JIRA", "Postman", "JasperStudio", "IntelliJ IDEA"],
  testing: ["JUnit", "Mockito", "JMeter"],
  methodologies: ["Agile/Scrum"],
};

const experiences = [
  {
    company: "eGeneration PLC",
    location: "Dhaka, Bangladesh",
    role: "Software Engineer",
    period: "Dec. 2024 – Present",
    highlights: [
      "Designed and developed independently deployable microservices for EGHealth, a cloud-ready, multi-tenant Hospital Management Information System (HMIS), using Java 17, Spring Boot, and PostgreSQL; services communicate via well-defined REST contracts and asynchronous messaging (Apache Kafka) with centralized service discovery.",
      "Architected the Revenue Cycle Management (RCM) microservice with a layered billing engine — modeling charge capture, invoice generation, due tracking, diagnostic test billing, and test-return reconciliation — designed to support multiple concurrent healthcare service lines with full audit traceability.",
      "Architected the OPD microservice end-to-end, including Appointment Scheduling with a conflict-free slot management model, doctor availability configuration, and an automated notification pipeline, and Employee Roster Scheduling with roster creation, date-based continuation, blocking rules, and role-based access control.",
      "Engineered a distributed ID Generation Policy system within the Registration Service, supporting configurable branch-wise prefixes, periodic counter resets (daily/monthly/yearly), and atomic generation to guarantee identifier uniqueness across all nodes in the distributed system.",
      "Architected the Supply Chain Management microservice, including an Opening Stock feature with multi-batch entry support and configurable approval workflows (draft/pending/approved).",
      "Delivered 7+ JasperReports (Invoice, Prescription, Item Barcode, Work Schedule, Spectacles Sales); resolved N+1 query problems in large-dataset reports by replacing inefficient JPA/Hibernate fetch strategies with optimized QueryDSL aggregation queries, significantly reducing report generation time.",
      "Resolved concurrent data-access bugs by applying transaction isolation levels and pessimistic/optimistic locking strategies across critical service endpoints.",
    ],
  },
  {
    company: "REVE Systems Ltd.",
    location: "Dhaka, Bangladesh",
    role: "Software Engineer",
    period: "Jul. 2023 – Nov. 2024",
    highlights: [
      "Designed and delivered independently deployable microservices and RESTful APIs for two large-scale government platforms, supporting high-concurrency distributed workloads.",
      "Optimized Oracle and MySQL schemas and query plans, improving data retrieval performance for high-volume transactional operations.",
      "Developed two individual microservices — Legal Management and Audit — for the National Board of Revenue (NBR) Customs Bond system using Spring Boot, Thymeleaf, and Oracle DB.",
      "Developed Vehicle Management and HR Management as two independent modules within the monolithic Parliament Resource Planning (PRP) application using Java, Spring Boot, and MySQL, integrating data across multiple government departments.",
      "Integrated third-party tools and external APIs, expanding platform capabilities and reducing manual processing overhead.",
    ],
  },
  {
    company: "BJIT Group",
    location: "Dhaka, Bangladesh",
    role: "Software Engineer",
    period: "Mar. 2021 – Jun. 2023",
    highlights: [
      "Led backend development of RESTful APIs for a Product Lifecycle Management (PLM) system integrated with the ENOVIA (3DEXPERIENCE) platform using Java and Spring Boot.",
      "Optimized data integration pipelines across ENOVIA modules, improving synchronization reliability for enterprise product data.",
      "Authored detailed API specifications and UML design documents, accelerating cross-team onboarding and reducing integration effort.",
      "Wrote clean, maintainable code following established design patterns and best practices, with active participation in code reviews.",
    ],
  },
];

const projects = [
  {
    title: "EGHealth – Hospital Management Information System",
    company: "eGeneration PLC",
    description:
      "Production microservices-based HMIS spanning RCM, OPD, Registration, and Supply Chain domains.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Angular", "Docker"],
    highlights: [
      "Delivered distributed ID generation, appointment scheduling, billing workflows, and pharmacy inventory management across independently deployable services.",
      "Improved backend performance through PostgreSQL query optimization and JPA/Hibernate tuning, lowering latency on critical service endpoints.",
    ],
  },
  {
    title: "Customs Bond Management System – NBR",
    company: "REVE Systems Ltd.",
    description:
      "Two individual microservices for Bangladesh's National Board of Revenue.",
    tech: ["Spring Boot", "Thymeleaf", "Oracle DB"],
    highlights: [
      "Developed Legal Management and Audit microservices for Bangladesh's National Board of Revenue using Spring Boot, Thymeleaf, and Oracle DB.",
      "Engaged directly with government stakeholders to ensure regulatory compliance and on-time delivery.",
    ],
  },
  {
    title: "Parliament Resource Planning (PRP)",
    company: "REVE Systems Ltd.",
    description: "RESTful APIs for Vehicle and HR Management modules.",
    tech: ["Java", "Spring Boot", "MySQL"],
    highlights: [
      "Designed and implemented RESTful APIs for Vehicle and HR Management modules using Java, Spring Boot, and MySQL.",
      "Scaled integration across multiple parliamentary departments, ensuring reliable data exchange in a distributed environment.",
    ],
  },
  {
    title: "Product Lifecycle Management (PLM – Enovia)",
    company: "BJIT Group",
    description:
      "REST API development for PLM systems integrated with 3DEXPERIENCE.",
    tech: ["Java", "Spring Boot", "ENOVIA"],
    highlights: [
      "Led REST API development for PLM systems integrated with the 3DEXPERIENCE (ENOVIA) platform using Java and Spring Boot.",
      "Produced comprehensive API documentation that significantly reduced partner team integration time.",
    ],
  },
];

const education = {
  university: "Bangladesh University of Professionals (BUP)",
  degree: "BSc in Information and Communication Engineering",
  period: "Jan. 2017 – Feb. 2021",
  cgpa: "3.42 / 4.00",
  coursework:
    "Algorithms, Data Structures, Operating Systems, Databases, Networking, Artificial Intelligence",
};

const certifications = [
  {
    name: "Scrum Team Member Accredited Certification™",
    issuer: "International Scrum Institute",
  },
  { name: "Spring Boot – Java Developer", issuer: "Amigoscode" },
  { name: "Interactivity with JavaScript", issuer: "Coursera" },
  { name: "Technical Skill Training", issuer: "BJIT Group" },
];

const navLinks = ["About", "Skills", "Experience", "Projects", "Contact"];

/* ─── COMPONENTS ───────────────────────────────────────── */

function Spotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const rafId = useRef<number>(0);
  const [isTouch, setIsTouch] = useState(false);

  const updateSpotlight = useCallback(() => {
    if (spotlightRef.current && !isTouch) {
      spotlightRef.current.style.background = `radial-gradient(600px circle at ${mousePos.current.x}px ${mousePos.current.y}px, rgba(59,130,246,0.06), transparent 70%)`;
    }
    rafId.current = requestAnimationFrame(updateSpotlight);
  }, [isTouch]);

  useEffect(() => {
    const hasTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(hover: none)").matches;
    setIsTouch(hasTouch);

    if (hasTouch) return;

    const handler = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handler, { passive: true });
    rafId.current = requestAnimationFrame(updateSpotlight);

    return () => {
      window.removeEventListener("mousemove", handler);
      cancelAnimationFrame(rafId.current);
    };
  }, [updateSpotlight]);

  if (isTouch) return null;

  return (
    <div
      ref={spotlightRef}
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  const { ref, visible } = useInView();
  return (
    <div ref={ref} className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
      <span
        className="font-mono text-blue-500 text-xs sm:text-sm tracking-wide transition-all duration-700 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateX(0)" : "translateX(-16px)",
        }}
      >
        {number}
      </span>
      <h2
        className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight transition-all duration-700 ease-out delay-75"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateX(0)" : "translateX(-16px)",
        }}
      >
        {title}
      </h2>
      <div
        className="h-px bg-gradient-to-r from-white/10 to-transparent flex-1 transition-all duration-700 ease-out delay-150 hidden sm:block"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
        }}
      />
    </div>
  );
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Card({
  children,
  className = "",
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`bg-white/[0.02] border border-white/[0.04] rounded-xl ${
        hover
          ? "hover:bg-white/[0.04] hover:border-white/[0.08] hover:shadow-[0_0_40px_-12px_rgba(59,130,246,0.08)]"
          : ""
      } transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-[60] md:hidden transition-all duration-300 ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-[#060b18]/90 backdrop-blur-xl transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      {/* Menu */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-8 transition-all duration-300 delay-75 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {navLinks.map((item, i) => (
          <Link
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={onClose}
            className="text-2xl font-mono text-slate-300 hover:text-blue-400 transition-colors duration-200"
            style={{
              transitionDelay: open ? `${i * 50 + 100}ms` : "0ms",
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(10px)",
            }}
          >
            {item}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── PAGE ─────────────────────────────────────────────── */

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#060b18] text-slate-400 antialiased selection:bg-blue-500/30 selection:text-white">
      <ThreeBackground />
      <Spotlight />

      {/* ── Fixed Sidebar (Social Links) ─────────────────── */}
      <div className="fixed bottom-0 left-8 z-40 hidden lg:flex flex-col items-center gap-6">
        {[
          { label: "LinkedIn", href: "https://linkedin.com/in/fazley-rabbi06" },
          { label: "GitHub", href: "https://github.com/Fazley-Rabbi06" },
          { label: "LeetCode", href: "https://leetcode.com/u/fazley-rabbi" },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-blue-400 transition-colors duration-300 text-[11px] font-mono tracking-widest uppercase"
            style={{ writingMode: "vertical-rl" }}
          >
            {link.label}
          </a>
        ))}
        <div className="w-px h-20 bg-gradient-to-b from-white/10 to-transparent" />
      </div>

      {/* ── Fixed Email (Bottom Right) ───────────────────── */}
      <div className="fixed bottom-0 right-8 z-40 hidden lg:flex flex-col items-center gap-6">
        <a
          href="mailto:rabbifazaly@gmail.com"
          className="text-slate-500 hover:text-blue-400 transition-colors duration-300 text-[11px] font-mono tracking-widest"
          style={{ writingMode: "vertical-rl" }}
        >
          rabbifazaly@gmail.com
        </a>
        <div className="w-px h-20 bg-gradient-to-b from-white/10 to-transparent" />
      </div>

      {/* ── Mobile Menu ──────────────────────────────────── */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* ── Navigation ───────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#060b18]/80 backdrop-blur-xl border-b border-white/[0.04]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-16">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <Link
              href="/"
              className="text-lg font-bold text-white tracking-tight hover:opacity-80 transition-opacity"
            >
              <span className="text-blue-500">F</span>R
            </Link>
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-0.5">
              {navLinks.map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-3 py-2 text-[13px] text-slate-400 hover:text-white rounded-md hover:bg-white/[0.04] transition-all duration-200 font-mono"
                >
                  {item}
                </Link>
              ))}
            </div>
            {/* Mobile hamburger */}
            <button
              className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span
                className={`block w-5 h-px bg-slate-300 transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
                }`}
              />
              <span
                className={`block w-5 h-px bg-slate-300 transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="min-h-screen flex items-center px-5 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto w-full pt-20 sm:pt-0">
          <FadeIn>
            <p className="font-mono text-blue-500 text-xs sm:text-sm mb-6 sm:mb-8 tracking-[0.2em] uppercase">
              Software Engineer
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="relative mb-4">
              <h1 className="text-4xl sm:text-5xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight">
                Fazley Rabbi
              </h1>
              <div className="absolute -inset-x-4 -inset-y-2 bg-blue-500/[0.03] blur-3xl rounded-full -z-10" />
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-slate-500 mb-6 sm:mb-10 leading-tight tracking-tight">
              Building scalable systems
              <br />
              <span className="text-slate-600">that solve real problems.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={300}>
            <p className="text-base sm:text-lg text-slate-400/80 max-w-xl leading-relaxed mb-8 sm:mb-12">
              5+ years architecting high-performance backend systems with Java,
              Spring Boot, and Microservices across healthcare, government, and
              enterprise domains.
            </p>
          </FadeIn>
          <FadeIn delay={400}>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href="#projects"
                className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3 sm:py-3.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-500 active:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/25"
              >
                View Projects
                <svg
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              <a
                href="/Resume-Fazley-Rabbi.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3 sm:py-3.5 border border-white/10 text-slate-300 rounded-lg font-medium text-sm hover:bg-white/[0.04] hover:border-white/20 hover:text-white active:bg-white/[0.06] transition-all duration-200"
              >
                Resume
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────── */}
      <section id="about" className="py-20 sm:py-28 px-5 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeading number="01." title="About" />
          <div className="grid md:grid-cols-3 gap-10 sm:gap-16">
            <div className="md:col-span-2 space-y-4 sm:space-y-5">
              <FadeIn>
                <p className="leading-relaxed text-sm sm:text-[15px]">
                  I am a Software Engineer with expertise in building
                  enterprise-grade applications. My experience spans across
                  healthcare, government, and enterprise domains, where I have
                  delivered scalable microservices architectures and optimized
                  database performance.
                </p>
              </FadeIn>
              <FadeIn delay={100}>
                <p className="leading-relaxed text-sm sm:text-[15px]">
                  With a strong foundation in Java and Spring Boot, I thrive on
                  solving complex distributed systems challenges. I am committed
                  to writing clean, maintainable code and following best
                  practices in software engineering.
                </p>
              </FadeIn>
              <FadeIn delay={200}>
                <p className="leading-relaxed text-sm sm:text-[15px]">
                  Currently, I am working at{" "}
                  <span className="text-white font-medium">
                    eGeneration PLC
                  </span>
                  , where I architect microservices for a cloud-ready Hospital
                  Management Information System.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={300}>
              <div className="relative group order-first md:order-last">
                <div className="relative w-48 sm:w-full max-w-[240px] mx-auto md:mx-0 aspect-[4/5] rounded-xl overflow-hidden bg-slate-800/50">
                  <Image
                    src="/profile.jpg"
                    alt="Fazley Rabbi"
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 192px, 240px"
                  />
                </div>
                <div className="absolute -inset-3 border border-blue-500/[0.08] rounded-2xl -z-10 group-hover:border-blue-500/15 transition-colors duration-500" />
                <div className="absolute -inset-3 bg-blue-500/[0.02] rounded-2xl -z-10 blur-xl group-hover:bg-blue-500/[0.04] transition-colors duration-500" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Skills ───────────────────────────────────────── */}
      <section id="skills" className="py-20 sm:py-28 px-5 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeading number="02." title="Skills" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {Object.entries(skills).map(([category, items], idx) => (
              <FadeIn key={category} delay={idx * 40}>
                <Card className="p-4 sm:p-5 h-full">
                  <h3 className="text-[11px] font-semibold text-white/50 mb-3 font-mono uppercase tracking-[0.15em]">
                    {category.replace(/([A-Z])/g, " $1").trim()}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 sm:px-2.5 py-1 text-xs sm:text-[13px] text-slate-300/90 bg-white/[0.04] rounded-md border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.12] hover:text-white transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ───────────────────────────────────── */}
      <section id="experience" className="py-20 sm:py-28 px-5 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeading number="03." title="Experience" />
          <div className="space-y-3 sm:space-y-4">
            {experiences.map((exp, index) => (
              <FadeIn key={index} delay={index * 60}>
                <Card className="p-5 sm:p-8" hover>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-5 sm:mb-6 gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-white mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-slate-400 text-sm">
                        {exp.company}
                        <span className="text-slate-600 mx-2">·</span>
                        {exp.location}
                      </p>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono bg-white/[0.03] px-3 py-1.5 rounded-md border border-white/[0.05] whitespace-nowrap self-start">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2.5 sm:space-y-3">
                    {exp.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 sm:gap-3 text-[13px] leading-[1.65] sm:leading-[1.7]"
                      >
                        <span className="text-blue-500/70 mt-[4px] sm:mt-[5px] flex-shrink-0 text-[8px]">
                          ◆
                        </span>
                        <span className="text-slate-400/90">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ─────────────────────────────────────── */}
      <section id="projects" className="py-20 sm:py-28 px-5 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeading number="04." title="Projects" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {projects.map((project, index) => (
              <FadeIn key={index} delay={index * 60}>
                <Card className="p-5 sm:p-6 h-full flex flex-col" hover>
                  <div className="mb-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-blue-500/[0.08] border border-blue-500/[0.08] flex items-center justify-center mb-3 group-hover:bg-blue-500/[0.12] group-hover:border-blue-500/[0.15] transition-all duration-300">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500/70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-semibold text-white mb-1 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-mono">
                      {project.company}
                    </p>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-400/80 mb-4 leading-relaxed flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4 sm:mb-5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] text-blue-400/70 bg-blue-500/[0.08] rounded border border-blue-500/[0.08] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-2 sm:space-y-2.5">
                    {project.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex gap-2 sm:gap-2.5 text-xs sm:text-[13px] leading-[1.55] sm:leading-[1.6]"
                      >
                        <span className="text-blue-500/70 mt-[2px] sm:mt-[3px] flex-shrink-0 text-[8px]">
                          ◆
                        </span>
                        <span className="text-slate-400/80">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education & Certifications ───────────────────── */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeading number="05." title="Education & Certifications" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <FadeIn>
              <Card className="p-5 sm:p-6 h-full" hover={false}>
                <h3 className="text-sm sm:text-[15px] font-semibold text-white mb-1">
                  {education.degree}
                </h3>
                <p className="text-slate-400 text-sm mb-1">
                  {education.university}
                </p>
                <p className="text-[11px] text-slate-500 font-mono mb-4 sm:mb-5">
                  {education.period}
                </p>
                <div className="space-y-2 sm:space-y-2.5 text-xs sm:text-[13px]">
                  <p className="text-slate-400">
                    <span className="text-white font-medium">CGPA:</span>{" "}
                    {education.cgpa}
                  </p>
                  <p className="text-slate-400 leading-relaxed">
                    <span className="text-white font-medium">
                      Relevant Coursework:
                    </span>{" "}
                    {education.coursework}
                  </p>
                </div>
              </Card>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="space-y-2.5 sm:space-y-3">
                {certifications.map((cert, index) => (
                  <Card key={index} className="p-3.5 sm:p-4" hover>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-blue-500/[0.06] border border-blue-500/[0.08] flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/[0.1] transition-colors duration-300">
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500/60"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342"
                          />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-[13px] font-semibold text-white truncate">
                          {cert.name}
                        </h3>
                        <p className="text-[10px] sm:text-[11px] text-slate-500">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Competitive Programming ──────────────────────── */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeading number="06." title="Competitive Programming" />
          <FadeIn>
            <Card className="p-5 sm:p-8" hover={false}>
              <ul className="space-y-2.5 sm:space-y-3">
                <li className="flex gap-2.5 sm:gap-3 leading-[1.65] sm:leading-[1.7] text-xs sm:text-[13px]">
                  <span className="text-blue-500/70 mt-[2px] sm:mt-[3px] flex-shrink-0 text-[8px]">
                    ◆
                  </span>
                  <span className="text-slate-400/90">
                    Solved 330+ problems on LeetCode, with focus on algorithms,
                    data structures, and system-level problem solving.
                  </span>
                </li>
                <li className="flex gap-2.5 sm:gap-3 leading-[1.65] sm:leading-[1.7] text-xs sm:text-[13px]">
                  <span className="text-blue-500/70 mt-[2px] sm:mt-[3px] flex-shrink-0 text-[8px]">
                    ◆
                  </span>
                  <span className="text-slate-400/90">
                    Active participant in LeetCode and CodeChef contests;
                    competed in multiple inter-university programming
                    competitions.
                  </span>
                </li>
              </ul>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section id="contact" className="py-20 sm:py-28 px-5 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeading number="07." title="Contact" />
          <FadeIn>
            <div className="max-w-xl">
              <p className="text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 text-slate-400">
                I am open to discussing new projects, creative ideas, or
                opportunities to be part of your vision. Whether you have a
                question or just want to say hi, my inbox is always open.
              </p>
              <a
                href="mailto:rabbifazaly@gmail.com"
                className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3 sm:py-3.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-500 active:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/25"
              >
                Say Hello
                <svg
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="py-8 sm:py-10 px-5 sm:px-8 lg:px-16 border-t border-white/[0.04]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-slate-600 font-mono">
            &copy; {new Date().getFullYear()} Fazley Rabbi
          </p>
          <div className="flex items-center gap-5 sm:gap-6">
            {[
              {
                label: "LinkedIn",
                href: "https://linkedin.com/in/fazley-rabbi06",
              },
              { label: "GitHub", href: "https://github.com/Fazley-Rabbi06" },
              {
                label: "LeetCode",
                href: "https://leetcode.com/u/fazley-rabbi",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-slate-600 hover:text-blue-400 transition-colors duration-200 font-mono"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
