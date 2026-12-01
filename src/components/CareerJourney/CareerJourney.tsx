"use client";
import { motion, Variants } from "framer-motion";
import "./CareerJourney.css";

interface CareerEntry {
  year: string;
  title: string;
  summary: string;
  description: string | string[];
  company?: string;
}

interface CareerJourneyProps {
  className?: string;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const careerData: CareerEntry[] = [
  {
    year: "SEPT 2025 — PRESENT",
    title: "AI-Assisted Software Developer & Digital Product Designer",
    company: "Independent Projects",
    summary: "Software development, generative AI integrations, and workflow automation.",
    description: [
      "Develop independent digital products and full-stack applications, combining frontend architecture, API integrations, and UX/UI design.",
      "Design and develop AI-powered automation pipelines for product data extraction, structured processing, validation, and visual content generation using Node.js and the OpenAI API.",
      "Apply AI-assisted development methodologies, including Spec-Driven Development, Context Engineering, and Harness Engineering, to structure requirements, organize agent workflows, and validate implementations.",
      "Integrate AI coding tools such as Codex, Claude Code, and GitHub Copilot into development workflows to support planning, implementation, and code review.",
    ],
  },
  {
    year: "SEPT 2024 — SEPT 2025",
    title: "Full-Stack Developer & UX/UI Designer",
    company: "OCEGES",
    summary: "ERP SaaS platform specializing in eCommerce operations, management, and automation.",
    description: [
      "Developed a bulk product import system with automated mapping to streamline eCommerce catalog integration.",
      "Designed and implemented a unified design system connecting Figma, UI foundations, design tokens, reusable components, and interaction patterns.",
      "Redesigned ERP interfaces, user flows, and onboarding experiences to simplify complex operational processes and improve usability.",
      "Contributed to functional analysis, software maintenance, and feature development, translating business requirements into implemented solutions.",
    ],
  },
  {
    year: "SEPT 2023 — SEPT 2024",
    title: "Full-Stack Developer",
    company: "FORLOPD",
    summary: "B2B consultancy specializing in data protection, cybersecurity, and regulatory compliance.",
    description: [
      "Designed and implemented an automated lead assignment system based on Round Robin logic, optimizing the distribution of sales opportunities.",
      "Developed dashboards and internal tools for tracking business metrics and operational performance.",
      "Implemented automations and communication workflows to streamline internal processes and reduce manual tasks.",
    ],
  },
  {
    year: "2016 — 2022",
    title: "Senior UX/UI & Digital Product Designer",
    company: "Freelance",
    summary: "Digital design, branding, user experience, and creative direction across multiple industries.",
    description: [
      "Led 50+ digital projects, delivering UX/UI, branding, and digital product solutions from concept to delivery.",
      "Coordinated multidisciplinary teams of up to 10 people, managing creative direction, workflows, and cross-functional collaboration.",
      "Managed the full project lifecycle, including user flows, prototyping, visual design, stakeholder communication, and final delivery.",
    ],
  },
];

function CareerJourney({ className = "" }: CareerJourneyProps) {
  return (
    <motion.section
      className={`career-journey ${className}`}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.header className="career-header" variants={fadeUp}>
        <h1>Career Journey</h1>
        <p className="career-subtitle">
          My professional experience and growth over the years
        </p>
      </motion.header>

      <div className="timeline">
        <div className="timeline-line"></div>

        {careerData.map((entry) => (
          <motion.article
            key={entry.year}
            className="timeline-entry"
            variants={staggerContainer}
          >
            <motion.div className="timeline-year" variants={slideInLeft}>
              <h2 className="year">{entry.year}</h2>
            </motion.div>

            <motion.div
              className="timeline-point"
              variants={fadeUp}
              whileHover={{ scale: 1.2 }}
            >
              <div className="point-inner"></div>
            </motion.div>

            <motion.div className="timeline-content" variants={slideInRight}>
              <h3>{entry.title}</h3>
              {entry.company && (
                <span className="entry-company">{entry.company}</span>
              )}
              <p className="entry-description summary">{entry.summary}</p>
              {Array.isArray(entry.description) ? (
                <ul className="entry-description">
                  {entry.description.map((point, pointIndex) => (
                    <li key={pointIndex}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p className="entry-description">{entry.description}</p>
              )}
            </motion.div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

export default CareerJourney;
