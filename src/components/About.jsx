import React from "react";
import { motion } from "framer-motion";

const story = [
  {
    number: "01",
    heading: "Building for the web",
    text: (
      <>
        I'm a B.Tech Computer Science student who enjoys building useful
        software through hands-on projects. I work across the stack, from
        React interfaces to Python and Django backends, and I care about
        making applications reliable, clear, and practical.
      </>
    ),
  },
  {
    number: "02",
    heading: "Exploring the full stack",
    text: (
      <>
        My recent work includes Django REST APIs, JWT authentication,
        PostgreSQL-backed applications, and AI-powered workflows. Projects
        such as FixFlow Agent, DailyJournal, and ArthaShield help me practise
        backend design, data handling, and full-stack integration.
      </>
    ),
  },
  {
    number: "03",
    heading: "Growing through projects",
    text: (
      <>
        I'm strengthening my Python, Django, database, and problem-solving
        skills while continuing to explore applied AI. I'm looking for remote
        backend or full-stack internship opportunities where I can contribute,
        learn from a team, and grow through real engineering work.
      </>
    ),
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-[#1A1A1A] px-4 pb-20 pt-32 sm:px-6 lg:py-24"
    >
      {/* Soft ambient lighting, kept within the existing charcoal and beige palette. */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#D8C3A5]/[0.06] blur-[120px]" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#B08968]/[0.07] blur-[140px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          {/* Editorial introduction */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:self-start"
          >
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#D8C3A5] to-[#B08968]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D8C3A5]">
                Get to know me
              </span>
            </div>

            <h1 className="max-w-md text-5xl font-bold leading-[1.05] tracking-[-0.045em] text-[#F6F1EB] sm:text-6xl">
              About
              <span className="mt-2 block bg-gradient-to-r from-[#D8C3A5] to-[#B08968] bg-clip-text text-transparent">
                Me.
              </span>
            </h1>

            <p className="mt-8 max-w-sm text-base leading-8 text-[#B7B7B7] sm:text-lg">
              I build practical web applications, explore backend systems,
              and turn ideas into useful products through hands-on projects.
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {["Django & Python", "Full-stack projects", "Applied AI"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#D8C3A5]/20 bg-[#D8C3A5]/[0.06] px-3 py-1.5 text-xs font-medium tracking-wide text-[#D8C3A5]"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            <div className="mt-12 hidden h-px w-28 bg-gradient-to-r from-[#D8C3A5]/70 to-transparent lg:block" />
          </motion.div>

          {/* Three concise chapters of the existing About copy */}
          <div className="space-y-0">
            {story.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.12, duration: 0.65 }}
                className="group grid gap-4 border-t border-[#D8C3A5]/20 py-8 sm:grid-cols-[56px_1fr] sm:gap-6 sm:py-10"
              >
                <span className="pt-1 font-mono text-sm tracking-[0.18em] text-[#B08968]">
                  {item.number}
                </span>

                <div>
                  <h2 className="mb-4 text-xl font-semibold tracking-[-0.025em] text-[#F6F1EB] transition-colors duration-300 group-hover:text-[#D8C3A5] sm:text-2xl">
                    {item.heading}
                  </h2>
                  <div className="max-w-2xl text-base leading-8 text-[#B7B7B7] sm:text-[1.05rem]">
                    {item.text}
                  </div>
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

export default About;
