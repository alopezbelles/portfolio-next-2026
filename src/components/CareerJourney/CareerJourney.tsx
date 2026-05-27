"use client";
import { motion, Variants } from "framer-motion";
import "./CareerJourney.css";

interface CareerEntry {
  year: string;
  title: string;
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
    year: "2025 - Present",
    title: "Full Stack Engineer & Design Systems",
    description: [
      "Contract independently on short-term projects, delivering full-stack solutions and frontend architecture for digital products across multiple clients.",
      "Building AI-native development workflows and integrating artificial intelligence into development environments using tools such as Claude Code and GitHub Copilot.",
      "Modernization of legacy applications through migration of jQuery components to React + TypeScript within full-stack environments based on the MERN ecosystem.",
    ],
    company: "Freelance",
  },
  {
    year: "2024-2025",
    title: "Full Stack Developer & UX/UI Designer",
    description: [
      "Developed a bulk import system with automated product mapping to facilitate synchronization and integration of eCommerce catalogs.",
      "Designed and implemented a unified design system (UI + components + interaction patterns) for the ERP, improving visual and functional consistency across the platform and establishing reusable standards for the development team.",
      "Redesigned key ERP modules applying UX principles, optimizing workflows and onboarding to improve usability in complex internal processes.",
    ],
    company:
      "OCEGES (ERP SaaS specialized in automation and management of eCommerce operations, startup of ~10 people)",
  },
  {
    year: "2023-2024",
    title: "Full Stack Developer",
    description: [
      "Designed and implemented an automated lead assignment system based on a Round Robin logic, optimizing the distribution of sales opportunities and improving the operational efficiency of the sales team.",
      "Developed dashboards and internal tools for tracking metrics and performance.",
      "Implemented automations and communication workflows to optimize internal processes and reduce manual tasks.",
    ],
    company:
      "FORLOPD (B2B consultancy specialized in data protection, cybersecurity, and regulatory compliance)",
  },
  {
    year: "2016-2022",
    title: "Senior UX/UI | Digital Product Designer",
    description: [
      "Led 50+ digital projects across multiple industries, delivering UX/UI, branding, and digital product solutions from concept to delivery.",
      "Coordinated multidisciplinary teams of up to 10 people, managing workflows, creative direction, and cross-functional collaboration.",
      "Owned the full project lifecycle — including user flows, prototyping, stakeholder communication, vendor coordination, and final delivery.",
    ],
    company: "Freelance",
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

        {careerData.map((entry, index) => (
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
