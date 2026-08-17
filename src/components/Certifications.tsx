"use client";

import { motion } from "framer-motion";
import { FiCheckCircle, FiExternalLink, FiAward } from "react-icons/fi";

const certificationsList = [
  {
    name: "Google Cloud Professional ML Engineer",
    issuer: "Google Cloud",
    date: "July 2025",
    badge: "Professional Level",
    skills: ["Model Deployment", "Kubeflow", "GCP Vertex AI", "MLOps"],
    link: "https://cloud.google.com/certification",
    color: "brand-cyan",
  },
  {
    name: "Deep Learning Specialization",
    issuer: "Coursera / deeplearning.ai",
    date: "January 2024",
    badge: "5-Course Sequence",
    skills: ["CNNs", "RNNs/Transformers", "Optimization", "Hyperparameters"],
    link: "https://www.coursera.org",
    color: "brand-purple",
  },
  {
    name: "Full Stack Developer Nanodegree",
    issuer: "Udacity",
    date: "August 2023",
    badge: "Accredited Program",
    skills: ["PostgreSQL", "Node/Express", "Auth & Security", "Kubernetes"],
    link: "https://www.udacity.com",
    color: "brand-emerald",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-cyan mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <FiCheckCircle size={13} className="text-brand-cyan" />
              VERIFIED CREDENTIALS // ACCREDITATIONS
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Certified <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-purple to-white">Expertise</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              Formal engineering validations and industry certifications in deep learning systems, cloud architecture, and full-stack software.
            </p>
          </motion.div>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsList.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass-card rounded-3xl p-8 flex flex-col justify-between hover:border-white/25 transition-all duration-300 relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform duration-300 shadow-inner">
                    <FiAward size={24} />
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-gray-300">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-space-grotesk text-white mb-2 group-hover:text-brand-cyan transition-colors">
                  {cert.name}
                </h3>

                <p className="text-sm font-mono text-gray-400 mb-6">
                  Issued by <span className="text-white font-medium">{cert.issuer}</span>
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((s, j) => (
                    <span
                      key={j}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-gray-400 border border-white/[0.04]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-xs font-mono text-gray-500">{cert.date}</span>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono font-semibold text-brand-cyan hover:text-white transition-colors flex items-center gap-1.5"
                >
                  Verify <FiExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
