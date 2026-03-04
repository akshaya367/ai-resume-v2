"use client";

import Link from "next/link";
import { ArrowRight, FileText, Sparkles, Zap, Shield, Star } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const features = [
  {
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    title: "Lightning Fast",
    description:
      "Enter your details and get a polished, professional resume in under 30 seconds. No more blank-page anxiety.",
  },
  {
    icon: <Shield className="w-6 h-6 text-emerald-400" />,
    title: "ATS-Optimized",
    description:
      "Engineered to pass Applicant Tracking Systems at Fortune 500 companies. Your resume will always be seen.",
  },
  {
    icon: <Sparkles className="w-6 h-6 text-brand-light" />,
    title: "AI-Powered Writing",
    description:
      "Smart keyword integration, impact-driven bullet points, and tailored language for your target role.",
  },
];

const stats = [
  { value: "10K+", label: "Resumes Created" },
  { value: "95%", label: "ATS Pass Rate" },
  { value: "30s", label: "Average Build Time" },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center relative overflow-hidden">
      {/* Ambient glowing orbs */}
      <div className="glow-orb w-[500px] h-[500px] bg-brand/15 top-[-10%] left-[20%]" />
      <div className="glow-orb w-[600px] h-[600px] bg-fuchsia-600/8 bottom-[10%] right-[10%]" />
      <div className="glow-orb w-[300px] h-[300px] bg-cyan-500/6 top-[60%] left-[5%]" />

      {/* ── Hero ────────────────────────── */}
      <section className="z-10 w-full max-w-6xl flex flex-col items-center text-center gap-6 px-6 pt-20 sm:pt-32 pb-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/10 text-sm font-medium text-brand-light"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered Resume Generation</span>
          <span className="ml-1 px-2 py-0.5 bg-brand/20 rounded-full text-xs font-semibold text-brand-light">
            FREE
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]"
        >
          Build your dream resume{" "}
          <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light via-accent to-fuchsia-400 text-glow">
            in seconds
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="text-lg sm:text-xl text-neutral-400 max-w-2xl leading-relaxed"
        >
          Stand out from the crowd with a professionally formatted, ATS-friendly
          resume tailored to your dream job — powered by cutting-edge AI.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="flex flex-col sm:flex-row gap-4 mt-4"
        >
          <Link
            href="/builder"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white btn-brand rounded-full cursor-pointer"
          >
            Start Building for Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/my-resumes"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-white rounded-full glass glass-card-hover transition-all duration-300 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            View My Resumes
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="flex items-center gap-8 sm:gap-12 mt-12"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── Features ────────────────────── */}
      <section className="z-10 w-full max-w-6xl px-6 py-20" id="features">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Everything you need to{" "}
            <span className="text-brand-light">land interviews</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            Our AI analyzes job requirements and crafts resumes that highlight your strengths in exactly the right way.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="flex flex-col items-start p-8 rounded-3xl glass-card glass-card-hover transition-all duration-300 cursor-default"
            >
              <div className="p-3 bg-white/5 rounded-2xl mb-6 border border-white/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white tracking-tight">
                {feature.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── How It Works ────────────────── */}
      <section className="z-10 w-full max-w-6xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Three steps to your{" "}
            <span className="text-brand-light">perfect resume</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Enter Your Details",
              description: "Fill in your name, experience, skills, and target role.",
              icon: <FileText className="w-5 h-5" />,
            },
            {
              step: "02",
              title: "AI Generates Resume",
              description: "Our AI crafts a tailored, professional resume in seconds.",
              icon: <Sparkles className="w-5 h-5" />,
            },
            {
              step: "03",
              title: "Download & Apply",
              description: "Export as PDF and start applying to your dream jobs.",
              icon: <Star className="w-5 h-5" />,
            },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="relative p-8 rounded-3xl glass-card text-center"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand text-white text-xs font-bold">
                Step {item.step}
              </div>
              <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-2xl border border-white/10 mb-5 mt-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────── */}
      <section className="z-10 w-full max-w-4xl px-6 py-20 mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-12 sm:p-16 rounded-3xl glass-card text-center overflow-hidden"
        >
          <div className="glow-orb w-[300px] h-[300px] bg-brand/20 top-[-30%] right-[-10%]" />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 relative z-10">
            Ready to build your resume?
          </h2>
          <p className="text-neutral-400 mb-8 relative z-10">
            Join thousands of job seekers who landed their dream roles with ResumeAI.
          </p>
          <Link
            href="/builder"
            className="relative z-10 inline-flex items-center gap-2 px-10 py-4 text-sm font-semibold text-white btn-brand rounded-full cursor-pointer"
          >
            Create Your Resume Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* ── Footer ──────────────────────── */}
      <footer className="z-10 w-full border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand" />
            <span>ResumeAI</span>
          </div>
          <p>© {new Date().getFullYear()} ResumeAI. Built with ❤️ and AI.</p>
        </div>
      </footer>
    </main>
  );
}
