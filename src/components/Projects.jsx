import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaTools,
  FaClock,
} from "react-icons/fa";

const featuredProjects = [
  {
    title: "FixFlow Agent",
    subtitle: "AI-Powered Campus Maintenance Operations",
    description:
      "An AI agent turns English or Malayalam campus complaints into structured maintenance work orders. It checks building zones, duplicate complaints, technician availability and SLA targets, then pauses for human approval before execution. Includes post-execution verification and safe notification retry handling.",
    tech: [
      "React",
      "Django REST Framework",
      "Gemini API",
      "Supabase",
      "Agent Orchestration",
      "Human-in-the-Loop",
      "Resend",
    ],
    status: "completed",
    github: "https://github.com/fjprojects/fixflow-agent",
    live: "https://fixflow-agent-frontend.vercel.app/",
  },
  {
    title: "ArthaShield",
    subtitle: "Privacy-First Financial Companion",
    description:
      "A privacy-focused finance platform that imports bank statements and SMS alerts, categorises transactions, distinguishes recurring commitments from spending patterns, detects own-account transfers, and provides an EMI reality check using XIRR. Financial figures are calculated by deterministic Python logic; optional AI commentary receives sanitized data and never performs the arithmetic.",
    tech: [
      "React",
      "Vite",
      "Django REST Framework",
      "Python",
      "Financial Analytics",
      "PII Sanitization",
      "PostgreSQL",
    ],
    status: "completed",
    github: "https://github.com/fjprojects/Arthasheild",
    live: "https://arthasheild.vercel.app/",
  },
  {
    title: "LabTwin — Track D",
    subtitle: "Multimodal AI Tutoring & Adaptive Programming Lab",
    description:
      "A multimodal learning platform where teachers upload PDFs, slide decks and lecture recordings; students get source-cited tutoring, verified adaptive assessments, BKT-based learning paths, Python/C/Java programming practice with hidden-test evaluation, progressive hints and viva practice. Optional speech/vision services and semantic LLM judging still require live-provider validation.",
    tech: [
      "React",
      "Vite",
      "Django",
      "Python",
      "Chroma RAG",
      "Bayesian Knowledge Tracing",
      "Adaptive Assessments",
      "Code Evaluation",
      "Vercel",
      "Render",
    ],
    status: "in-progress",
    github: "https://github.com/fjprojects/LabTwin-Track-D-2026",
    live: "https://labtwin-track-d-frontend.vercel.app/",
  },
  {
    title: "Timberly",
    subtitle: "Full-Stack Furniture E-Commerce Platform",
    description:
      "A full-stack furniture storefront with searchable and filterable products, product detail pages, a persistent cart, JWT authentication, demo checkout, order history, contact submissions, and Django admin management. Checkout is a demo and does not process real payments.",
    tech: [
      "React",
      "Vite",
      "Django",
      "Django REST Framework",
      "JWT",
      "PostgreSQL-ready",
    ],
    status: "completed",
    github: "https://github.com/fjprojects/Timberly",
    live: "https://timberly-store.onrender.com/",
  },
  {
    title: "DailyJournal",
    subtitle: "Private Full-Stack Journaling Application",
    description:
      "A private journaling app with JWT access and refresh tokens, protected React routes, user-specific entry access, and complete CRUD operations. Includes mood tracking, favorites, search, date filters, a calendar, writing statistics and streak tracking.",
    tech: [
      "React",
      "Vite",
      "Django",
      "Django REST Framework",
      "Simple JWT",
      "Axios",
      "SQLite",
    ],
    status: "completed",
    github: "https://github.com/fjprojects/DailyJournal",
  },
  {
    title: "Agent Trio — AI Event Planner",
    subtitle: "Multi-Agent Planning, Auditing & Repair",
    description:
      "Three collaborating AI agents plan an event: Mastermind divides the work, Workhorse drafts the schedule and budget, and Devil's Advocate audits the plan for conflicts. Deterministic validators check budgets, timelines and task coverage, while the workflow records corrections and supports deliberate stress tests.",
    tech: [
      "React",
      "Vite",
      "FastAPI",
      "Python",
      "LLM API",
      "Multi-Agent Orchestration",
      "Server-Sent Events",
    ],
    status: "completed",
    github: "https://github.com/fjprojects/agent-trio-promptwars-2026",
    live: "https://agent-trio-promptwars-2026.onrender.com/",
  },
  {
    title: "OcuSense AI 13",
    subtitle: "AI-Powered Eye Wellness Platform",
    description:
      "A full-stack eye-wellness platform with webcam-based blink monitoring, screen-distance and posture cues, focus tracking, hydration and medicine reminders, and monitoring history. The React frontend connects to a Django API.",
    tech: [
      "React",
      "Django",
      "MediaPipe",
      "Computer Vision",
      "Python",
      "Vercel",
      "Render",
    ],
    status: "completed",
    github: "https://github.com/fjprojects/OcuSense-AI",
    live: "https://ocusense-ai-13-frontend.vercel.app/",
  },
  {
    title: "Bus Route Information System",
    subtitle: "Wayfinder · Public Transport Route Discovery",
    description:
      "A React and Django route-discovery workspace with origin/destination filters, route search, journey-time sorting, sample frequency comparison, and stop-by-stop details. The included network is fictional and is not connected to official timetables or live transport feeds.",
    tech: [
      "React",
      "Vite",
      "Django",
      "Python",
      "Django ORM",
      "JSON API",
      "Vercel",
      "Render",
    ],
    status: "in-progress",
    github: "https://github.com/fjprojects/Bus-Route-Information-System",
    live: "https://wayfinder-route-explorer.vercel.app/",
  },
];

const additionalProjects = [
  {
    title: "LabTwin Alexa+",
    subtitle: "Voice-First AI Learning Companion",
    description:
      "An independent Alexa+-style learning prototype with browser voice interaction, multi-turn context, grounded course-note retrieval, source citations, adaptive quizzes, server-side grading and Bayesian Knowledge Tracing. It is not an official Amazon Alexa+ skill.",
    tech: [
      "React",
      "Django",
      "Web Speech API",
      "RAG",
      "JWT",
      "Bayesian Knowledge Tracing",
    ],
    status: "completed",
    github: "https://github.com/fjprojects/LabTwin-AlexaPlus-2026",
    live: "https://labtwin-frontend.onrender.com/",
  },
  {
    title: "AI Recovery Assistant",
    subtitle: "Reform · Movement Information Platform",
    description:
      "A React and Django movement-reference library with category filters, search, professional-guidance notes, and a session-only discussion list. Its catalogue is illustrative and does not provide exercise prescriptions, recovery assessment or diagnosis.",
    tech: [
      "React",
      "Vite",
      "Django",
      "Python",
      "Django ORM",
      "JSON API",
    ],
    status: "in-progress",
    github: "https://github.com/fjprojects/AI-Recovery-Assistant",
    live: "https://reform-movement-library.vercel.app/",
  },
  {
    title: "GaitGuardian",
    subtitle: "Mobility Insights & Descriptive Analytics",
    description:
      "A React and Django mobility-data workspace with session summaries, walking-speed trends, validated local CSV import/export and descriptive comparisons. It uses fictional sample measurements and does not provide clinical assessment or fall-risk prediction.",
    tech: [
      "React",
      "Vite",
      "Django",
      "Python",
      "CSV Validation",
      "SVG Analytics",
      "JSON API",
    ],
    status: "in-progress",
    github: "https://github.com/fjprojects/GaitGuardian",
    live: "https://gaitguardian-mobility-dashboard.vercel.app/",
  },
  {
    title: "Developer Portfolio",
    subtitle: "Personal Portfolio Website",
    description:
      "A responsive portfolio showcasing projects, technical skills, certificates, education and contact information, built with reusable React components and motion effects.",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "React Router",
    ],
    status: "completed",
    github: "https://github.com/fjprojects/my-portfolio",
    live: "https://francis-job.netlify.app/",
  },
];

const statusConfig = {
  completed: {
    label: "Completed",
    icon: FaCheckCircle,
    className:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  "in-progress": {
    label: "In Progress",
    icon: FaTools,
    className:
      "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  upcoming: {
    label: "Upcoming",
    icon: FaClock,
    className:
      "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
};

const ProjectLink = ({ href, icon, children }) => {
  if (!href) return null;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="site-link text-sm"
      whileHover={{ x: 3 }}
    >
      {icon}
      {children}
    </motion.a>
  );
};

const ProjectGrid = ({ items }) => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {items.map((project, index) => {
      const status =
        statusConfig[project.status] || statusConfig.upcoming;
      const StatusIcon = status.icon;

      return (
        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ delay: (index % 3) * 0.1, duration: 0.55 }}
          whileHover={{
            y: -8,
            borderColor: "#D8C3A5",
            boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
          }}
          className="bg-[#262626] rounded-xl p-6 border border-[#3A3A3A] transition-all duration-300 flex flex-col min-h-[420px]"
        >
          <div className="flex justify-between items-start gap-3 mb-4">
            <div>
              <h3 className="text-xl font-semibold text-[#F6F1EB]">
                {project.title}
              </h3>
              <p className="text-sm text-[#D8C3A5] mt-1">
                {project.subtitle}
              </p>
            </div>

            <span
              className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${status.className}`}
            >
              <StatusIcon />
              {status.label}
            </span>
          </div>

          <p className="text-[#B7B7B7] text-sm mb-5 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((technology) => (
              <motion.span
                key={technology}
                className="text-xs px-3 py-1 bg-[#D8C3A5]/10 text-[#D8C3A5] rounded-full border border-[#D8C3A5]/10"
                whileHover={{ scale: 1.06 }}
              >
                {technology}
              </motion.span>
            ))}
          </div>

          <div className="flex items-center gap-5 pt-4 mt-auto border-t border-[#3A3A3A]">
            <ProjectLink href={project.github} icon={<FaGithub />}>
              Code
            </ProjectLink>
            {project.live && (
              <ProjectLink
                href={project.live}
                icon={<FaExternalLinkAlt />}
              >
                Live Demo
              </ProjectLink>
            )}
          </div>
        </motion.article>
      );
    })}
  </div>
);

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-[#1A1A1A]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl font-bold mb-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block bg-gradient-to-r from-[#D8C3A5] via-[#D8C3A5] to-[#B08968] bg-clip-text text-transparent">
              Featured Projects
            </span>
          </motion.h2>

          <motion.p
            className="text-[#B7B7B7] text-center max-w-2xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Selected full-stack, backend and AI projects that demonstrate
            practical software engineering, problem-solving and product building.
          </motion.p>

          <ProjectGrid items={featuredProjects} />

          <div className="mt-20">
            <motion.h3
              className="text-3xl font-bold mb-4 text-center text-[#D8C3A5]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              More Projects
            </motion.h3>
            <p className="text-[#B7B7B7] text-center max-w-2xl mx-auto mb-10 leading-relaxed">
              More experiments and products built while exploring voice AI,
              data interfaces and web development.
            </p>
            <ProjectGrid items={additionalProjects} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
