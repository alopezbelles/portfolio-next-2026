"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import DataContact from "../DataContact/DataContact";
import type { Variants } from "framer-motion";
import "./AboutSection.css";

// interface HomePageProps {
//   projects: Project[];
// }

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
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

function AboutSection() {
  return (
    <div className="about-section">
      <main className="main-content">
        <motion.section
          className=""
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <header className="hero-profile"></header>

          <div className="about-content">
            <div className="about-info">
              <motion.h1 variants={fadeUp} className="hero-title">
                About Me
              </motion.h1>
              <motion.div variants={fadeUp} className="about-description">
                <p>Hey there!</p>
                <p>
                  I’m Alejandro López, an <b>AI-Assisted Software Developer</b> based
                  in Spain, with 10+ years in design and 3+ in software
                  development.
                </p>
                <p>
                  I build intuitive, scalable, and maintainable products from
                  strategy, UX/UI, and design systems through full-stack
                  development, generative AI integration, and workflow
                  automation. My approach combines product thinking with
                  AI-assisted development, Spec-Driven Development, Context
                  Engineering, and Harness Engineering.
                </p>
              </motion.div>
              <motion.div className="about-stats" variants={fadeUp}>
                <motion.div variants={fadeUp}>
                  <h2>10+ Years</h2>
                  <p>Design Experience</p>
                  <p>UX/UI &amp; Digital Product Design</p>
                </motion.div>
                <motion.div variants={fadeUp}>
                  <h2>3+ Years</h2>
                  <p>Full-Stack Software </p>
                  <p>Development</p>
                </motion.div>
                <motion.div variants={fadeUp}>
                  <h2>End-to-End</h2>
                  <p>Product Development</p>
                  <p>Design, Engineering &amp; AI</p>
                </motion.div>
              </motion.div>
              <DataContact fadeUp={fadeUp} />
            </div>

            <motion.figure className="profile-figure" variants={fadeUp}>
              <Image
                src="/images/image-profile.jpg"
                alt="Alejandro López"
                width={400}
                height={400}
                priority
                className="profile-photo-about"
              />
            </motion.figure>
          </div>
        </motion.section>
      </main>
    </div>
  );
}

export default AboutSection;
