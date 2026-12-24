import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

import pythonCertificate from "../assets/python-certificate.pdf";
import pythonThumbnail from "../assets/python-thumbnail.jpeg";
import cCertificate from "../assets/c-programming-certificate.jpeg";
import nthIndexCertificate from "../assets/nth-index.jpg";

const Certificates = () => {
  const [imageErrors, setImageErrors] = useState({});
  const [loadedImages, setLoadedImages] = useState({});

  const certificates = [
    {
      id: "python",
      title: "Crash Course on Python",
      issuer: "Google & Coursera",
      image: pythonThumbnail,
      link: pythonCertificate,
      isPdf: true,
      date: "Jan 2026",
      description:
        "Completed Google's Crash Course on Python covering Python fundamentals, control flow, functions, modules, file handling, and object-oriented programming.",
    },
    {
      id: "c",
      title: "C Programming",
      issuer: "Bullsnet Computer Education",
      image: cCertificate,
      link: cCertificate,
      isPdf: false,
      date: "Jul 2025",
      description:
        "Successfully completed the C Programming course with an A+ grade, covering arrays, pointers, structures, file handling, memory management, and introductory data structures.",
    },
    {
      id: "nth-index-react",
      title: "React Developer Internship",
      issuer: "Nth Index Software Solutions LLP",
      image: nthIndexCertificate,
      link: nthIndexCertificate,
      isPdf: false,
      date: "Jun 2026",
      description:
        "Completed a React.js web development internship from June 8 to June 30, 2026, demonstrating skills in responsive user-interface development and component-based architecture.",
    },
    {
      id: "agentic-ai-sprint",
      title: "Agentic AI Product Build Sprint",
      issuer: "Christ College of Engineering — CSE (Data Science)",
      image: "/certificates/agentic-ai-sprint.webp",
      link: "/certificates/agentic-ai-sprint.webp",
      pendingAsset: true,
      isPdf: false,
      date: "Aug 2026",
      description:
        "Participated in the Agentic AI workshop on August 8, 2026, and the virtual Product Build Sprint held August 9–17, 2026.",
    },
    {
      id: "master-git-github",
      title: "Master Git & GitHub",
      issuer: "IEEE Computer Society, Christ College of Engineering & Ekholon",
      image: "/certificates/git-github-workshop.webp",
      link: "/certificates/git-github-workshop.webp",
      pendingAsset: true,
      isPdf: false,
      date: "Sep 2026",
      description:
        "Participated in the online Master Git & GitHub session on September 13, 2026, focused on modern development and version-control practices.",
    },
    {
      id: "ai-conclave-hackathon",
      title: "AI Conclave Hackathon 2026",
      issuer: "Amal Jyothi College of Engineering",
      image: "/certificates/ai-conclave-hackathon.webp",
      link: "/certificates/ai-conclave-hackathon.webp",
      pendingAsset: true,
      isPdf: false,
      date: "Sep 2026",
      description:
        "Participated in the hackathon held on September 16, 2026, as part of AI Conclave 2026 organized by Amal Jyothi College of Engineering.",
    },
    {
      id: "edvinci-ai-hackathon-2026",
      title: "Edvinci AI Hackathon 2026",
      issuer: "Edvinci",
      image: "/certificates/edvinci-ai-hackathon-2026.webp",
      link: "https://www.edvinci.com/certificates/EDV-2WABQ-QKSJG",
      isPdf: false,
      actionLabel: "View Credential",
      date: "Dec 2026",
      description:
        "Participated in the 49-hour online Edvinci AI Hackathon held on December 11–13, 2026, with the project FixFlow Agent. Issued December 20, 2026. Certificate ID: EDV-2WABQ-QKSJG.",
    },
    {
      id: "multimodal-ai-hackathon-2026",
      title: "Multimodal AI Hackathon 2026",
      issuer: "KamandPrompt, IIT Mandi",
      image: "/certificates/multimodal-ai-hackathon-2026.pdf",
      link: "/certificates/multimodal-ai-hackathon-2026.pdf",
      isPdfPreview: true,
      isPdf: true,
      date: "Oct 2026",
      description:
        "Secured Rank 7 in Track D as part of Team LabTwin at the Multimodal AI Hackathon 2026, organized by KamandPrompt, IIT Mandi, with AugLi.ai and PurpleRain Tech.",
    },
    {
      id: "nptel-electronic-systems-design",
      title: "Electronic Systems Design: Hands-on Circuits and PCB Design with CAD Software",
      issuer: "NPTEL, IIT Madras",
      image: "/certificates/nptel-electronic-systems-design.pdf",
      link: "/certificates/nptel-electronic-systems-design.pdf",
      isPdfPreview: true,
      isPdf: true,
      date: "Oct 2026",
      description:
        "Earned an Elite certificate with a consolidated score of 66% in NPTEL's 12-week course conducted from July to October 2026.",
    },
    {
      id: "arthaton-2026-special-mention",
      title: "Arthaton 2026 — Special Mention",
      issuer: "Team Arthaton · AI for Finance Online Hackathon",
      image: "/certificates/arthaton-2026-special-mention.webp",
      link: "/certificates/arthaton-2026-special-mention.webp",
      isPdf: false,
      actionLabel: "View Credential",
      date: "Nov 2026",
      description:
        "Received a Special Mention for ArthaShield at Arthaton 2026, an online AI-for-finance hackathon for college students across India. Certificate ID: ARTH-BR7Z-ECJ3.",
    },
  ];

  // Keep the last three certificates hidden and show only cards with uploaded assets.
  const visibleCertificates = certificates
    .slice(0, -3)
    .filter((certificate) => !certificate.pendingAsset);

  const handleImageError = (certificateId) => {
    setImageErrors((previous) => ({
      ...previous,
      [certificateId]: true,
    }));
  };

  const getFallbackImage = () =>
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="200"%3E%3Crect width="400" height="200" fill="%231A1A1A"/%3E%3Ctext x="200" y="120" font-size="60" text-anchor="middle" fill="%23D8C3A5"%3E%F0%9F%93%9C%3C/text%3E%3C/svg%3E';

  const canViewCertificate = (certificate) =>
    Boolean(certificate.link && certificate.link !== "#") &&
    (!certificate.pendingAsset || Boolean(loadedImages[certificate.id]));

  const handleViewCertificate = (certificate, event) => {
    event.preventDefault();
    if (canViewCertificate(certificate)) {
      window.open(certificate.link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="certificates"
      className="min-h-screen py-32 px-4 bg-[#1A1A1A] relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[#D8C3A5]/10 blur-[140px]" />

        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#B08968]/10 blur-[160px]" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D8C3A5] to-[#B08968]"
            >
              My Certificates
            </motion.h2>

            <p className="text-[#B7B7B7] max-w-2xl mx-auto mt-4 leading-relaxed">
              Courses and internship credentials documenting my technical
              learning and practical development experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto">
            {visibleCertificates.map((certificate, index) => (
              <motion.article
                key={certificate.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="bg-[#262626] rounded-xl overflow-hidden border border-[#3A3A3A] hover:border-[#D8C3A5]/40 transition-all duration-300 group flex flex-col"
              >
                <div
                  className="relative w-full h-56 bg-[#1A1A1A] overflow-hidden cursor-pointer"
                  onClick={(event) =>
                    handleViewCertificate(certificate, event)
                  }
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${certificate.title} certificate`}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      handleViewCertificate(certificate, event);
                    }
                  }}
                >
                  {certificate.pendingAsset && imageErrors[certificate.id] ? (
                    <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center gap-3 bg-[#222222]">
                      <span className="text-xs uppercase tracking-[0.2em] text-[#D8C3A5]">Certificate of Participation</span>
                      <span className="text-xl font-semibold text-[#F6F1EB]">{certificate.title}</span>
                      <span className="text-xs text-[#B7B7B7]">{certificate.issuer}</span>
                      <span className="text-xs text-[#999999]">Original image pending upload</span>
                    </div>
                  ) : certificate.isAwardPreview ? (
                    <div className="h-full w-full flex flex-col items-center justify-center text-center px-5 py-4 bg-gradient-to-br from-[#33281E] via-[#29231D] to-[#171717]">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]">Arthaton 2026 · AI for Finance</span>
                      <div className="w-full my-4 py-4 border-y border-[#D8C3A5]/40">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#B7B7B7] mb-2">Certificate of Recognition</p>
                        <p className="text-2xl md:text-3xl font-bold tracking-wide text-[#F6F1EB]">SPECIAL MENTION</p>
                      </div>
                      <p className="text-sm text-[#D8C3A5]">Recognised for</p>
                      <p className="text-lg font-semibold text-[#F6F1EB] mt-1">ArthaShield</p>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#B7B7B7] mt-4">Portfolio preview · Nov 2026</p>
                    </div>
                  ) : certificate.isPdfPreview ? (
                    <iframe
                      src={`${certificate.image}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                      title={`${certificate.title} preview`}
                      className="w-full h-full border-0 pointer-events-none bg-white"
                      onLoad={() => setLoadedImages((previous) => ({ ...previous, [certificate.id]: true }))}
                    />
                  ) : (
                    <img
                      src={imageErrors[certificate.id] ? getFallbackImage() : certificate.image}
                      alt={`${certificate.title} certificate`}
                      className="w-full h-full object-contain bg-[#1A1A1A] p-3 transition-transform duration-500 group-hover:scale-105"
                      onLoad={() => setLoadedImages((previous) => ({ ...previous, [certificate.id]: true }))}
                      onError={() => handleImageError(certificate.id)}
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#262626] via-transparent to-transparent opacity-60 pointer-events-none" />

                  <div className="absolute top-4 right-4 bg-[#151515]/80 backdrop-blur-sm px-3 py-1 rounded-full border border-[#3A3A3A]">
                    <span className="text-xs text-[#D8C3A5]">
                      {certificate.date}
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <span className="text-white text-sm font-medium bg-[#D8C3A5]/20 px-4 py-2 rounded-full border border-[#D8C3A5]/30 backdrop-blur-sm">
                      {certificate.actionLabel || "View Credential"}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-[#F6F1EB] mb-1">
                    {certificate.title}
                  </h3>

                  <p className="text-[#D8C3A5] text-sm font-medium mb-2">
                    {certificate.issuer}
                  </p>

                  <p className="text-[#B7B7B7] text-sm leading-relaxed">
                    {certificate.description}
                  </p>

                  <button
                    type="button"
                    onClick={(event) =>
                      handleViewCertificate(certificate, event)
                    }
                    disabled={!canViewCertificate(certificate)}
                    className="site-link text-sm mt-auto pt-5 group-hover:gap-3 bg-transparent border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {canViewCertificate(certificate) ? (certificate.actionLabel || "View Credential") : "Preview pending"}

                    <FaExternalLinkAlt
                      size={12}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            <div className="bg-[#262626] p-6 rounded-xl text-center border border-[#3A3A3A]">
              <div className="text-3xl font-bold text-[#D8C3A5]">
                {visibleCertificates.length}
              </div>

              <div className="text-sm text-[#B7B7B7] mt-1">
                Credentials
              </div>
            </div>

            <div className="bg-[#262626] p-6 rounded-xl text-center border border-[#3A3A3A]">
              <div className="text-3xl font-bold text-[#D8C3A5]">10+</div>

              <div className="text-sm text-[#B7B7B7] mt-1">
                Technologies Learned
              </div>
            </div>

            <div className="bg-[#262626] p-6 rounded-xl text-center border border-[#3A3A3A]">
              <div className="text-3xl font-bold text-[#D8C3A5]">
                2025–2026
              </div>

              <div className="text-sm text-[#B7B7B7] mt-1">
                Active Learning
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-[#B7B7B7] text-sm">
              Learning through courses, projects, and practical experience.
            </p>

            <a
              href="/contact"
              className="inline-block mt-4 px-6 py-2 bg-[#D8C3A5]/10 text-[#D8C3A5] rounded-full hover:bg-[#D8C3A5]/20 transition-colors text-sm border border-[#D8C3A5]/20"
            >
              Discuss my experience
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
