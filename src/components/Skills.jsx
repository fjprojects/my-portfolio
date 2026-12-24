import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const skillCategories = [
  {
    number: "01",
    title: "Languages",
    description: "Programming foundations used across coursework and projects.",
    skills: [
      { name: "Python", icon: "🐍" },
      { name: "JavaScript", icon: "🟨" },
      { name: "Java", icon: "☕" },
      { name: "C", icon: "💻" },
    ],
  },
  {
    number: "02",
    title: "Frontend",
    description: "Building responsive interfaces and interactive web experiences.",
    skills: [
      { name: "React", icon: <FaReact />, color: "#61DAFB" },
      { name: "HTML5", icon: "🌐" },
      { name: "CSS3", icon: "🎨" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
      { name: "Vite", icon: "⚡" },
    ],
  },
  {
    number: "03",
    title: "Backend & APIs",
    description: "Developing server-side applications, authentication, and APIs.",
    skills: [
      { name: "Django", icon: "🎯" },
      { name: "Django REST Framework", icon: "🔌" },
      { name: "FastAPI", icon: "🚀" },
      { name: "REST APIs", icon: "🔗" },
      { name: "JWT Authentication", icon: "🔐" },
    ],
  },
  {
    number: "04",
    title: "Databases",
    description: "Working with relational data and managed backend services.",
    skills: [
      { name: "PostgreSQL", icon: "🐘" },
      { name: "SQLite", icon: "🗄️" },
      { name: "Supabase", icon: "⚡" },
    ],
  },
  {
    number: "05",
    title: "Tools & AI",
    description: "Version control and AI techniques used in practical projects.",
    skills: [
      { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
      { name: "GitHub", icon: "🐙" },
      { name: "Gemini API", icon: "✨" },
      { name: "RAG", icon: "📚" },
      { name: "AI Agent Workflows", icon: "🤖" },
    ],
  },
];

const totalSkills = skillCategories.reduce(
  (total, category) => total + category.skills.length,
  0
);

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative isolate flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-[#111111] px-4 pb-20 pt-32 sm:px-6 lg:py-24"
    >
      {/* Warm ambient lighting to match the About page */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#D8C3A5]/[0.06] blur-[130px]" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#B08968]/[0.07] blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          {/* Editorial introduction */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-36"
          >
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#D8C3A5] to-[#B08968]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D8C3A5]">
                My toolkit
              </span>
            </div>

            <h1 className="max-w-md text-5xl font-bold leading-[1.05] tracking-[-0.045em] text-[#F6F1EB] sm:text-6xl">
              Skills &
              <span className="mt-2 block bg-gradient-to-r from-[#D8C3A5] to-[#B08968] bg-clip-text text-transparent">
                Technologies.
              </span>
            </h1>

            <p className="mt-8 max-w-sm text-base leading-8 text-[#B7B7B7] sm:text-lg">
              The technologies I use to build responsive, interactive, and
              practical web applications — and continue growing as a developer.
            </p>

            <div className="mt-10 flex items-center gap-5">
              <div>
                <p className="text-3xl font-bold tracking-tight text-[#D8C3A5]">
                  {String(totalSkills).padStart(2, "0")}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8F8A83]">
                  Technologies
                </p>
              </div>
              <span className="h-10 w-px bg-[#D8C3A5]/20" />
              <div>
                <p className="text-3xl font-bold tracking-tight text-[#D8C3A5]">
                  {String(skillCategories.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8F8A83]">
                  Skill areas
                </p>
              </div>
            </div>

            <div className="mt-12 hidden h-px w-28 bg-gradient-to-r from-[#D8C3A5]/70 to-transparent lg:block" />
          </motion.div>

          {/* Skill groups */}
          <div className="space-y-5">
            {skillCategories.map((category, index) => (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.12, duration: 0.65 }}
                className="group rounded-2xl border border-[#3A3A3A] bg-gradient-to-br from-[#262626] to-[#202020] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8C3A5]/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.22)] sm:p-7"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-2 flex items-center gap-3">
                      <span className="font-mono text-xs tracking-[0.18em] text-[#B08968]">
                        {category.number}
                      </span>
                      <span className="h-px w-7 bg-[#D8C3A5]/30" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F8A83]">
                        Skill group
                      </span>
                    </div>
                    <h2 className="text-xl font-semibold tracking-[-0.025em] text-[#F6F1EB] transition-colors duration-300 group-hover:text-[#D8C3A5] sm:text-2xl">
                      {category.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#9F9A93]">
                      {category.description}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#D8C3A5]/20 px-3 py-1 text-xs font-medium text-[#D8C3A5]">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3 }}
                      transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      className="flex min-h-[66px] items-center gap-3 rounded-xl border border-[#3A3A3A]/80 bg-[#171717]/65 px-3 py-3 transition-colors duration-300 hover:border-[#D8C3A5]/30 hover:bg-[#D8C3A5]/[0.06] sm:px-4"
                    >
                      <span
                        className="flex shrink-0 items-center justify-center text-xl"
                        style={{ color: skill.color }}
                        aria-hidden="true"
                      >
                        {skill.icon}
                      </span>
                      <span className="text-sm font-medium text-[#EAE4DC]">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.article>
            ))}
            <div className="h-px w-full bg-gradient-to-r from-[#D8C3A5]/20 via-[#D8C3A5]/10 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
