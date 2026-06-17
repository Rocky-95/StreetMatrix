"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "Cities Impacted" },
  { value: "30+", label: "Expert Consultants" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden hero-gradient">
      {/* Pattern overlay */}
      <div className="absolute inset-0 pattern-overlay" />

      {/* Animated gradient orbs */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-teal-500/15 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="h-px w-12 bg-gradient-to-r from-emerald-400 to-transparent" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
                People &middot; Streets &middot; Cities
              </span>
            </motion.div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Building{" "}
              <span className="gradient-text">Sustainable</span>
              <br />& Smart Cities
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-slate-300">
              We are a passionate team striving to make cities more livable and
              sustainable through expertise in Urban Planning, Mobility, Safety,
              Smart Tech, and Visual Design.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-light px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-emerald-500/25 transition-all hover:shadow-2xl hover:shadow-emerald-500/30 hover:brightness-110"
              >
                Explore Our Services
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/5"
              >
                Learn More
              </a>
            </div>
          </motion.div>

          {/* Right - Stats / Visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Decorative city illustration using CSS shapes */}
              <div className="relative mx-auto flex h-96 w-96 items-end justify-center gap-3 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                {/* City skyline bars */}
                {[40, 65, 55, 80, 45, 70, 50, 60, 75, 42].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{
                      delay: 0.6 + i * 0.1,
                      duration: 0.8,
                      ease: "easeOut",
                    }}
                    className="w-6 rounded-t-sm bg-gradient-to-t from-emerald-600 to-emerald-400 opacity-80"
                    style={{ minHeight: 0 }}
                  />
                ))}

                {/* Floating stat cards */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                  className="absolute -top-4 -right-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md"
                >
                  <div className="text-2xl font-bold text-emerald-400">
                    CO2
                  </div>
                  <div className="text-xs text-slate-300">Carbon Neutral</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4, duration: 0.5 }}
                  className="absolute -bottom-4 -left-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md"
                >
                  <div className="text-2xl font-bold text-emerald-400">
                    EV
                  </div>
                  <div className="text-xs text-slate-300">
                    Green Transport
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="text-3xl font-bold text-emerald-400">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1.5">
          <motion.div
            animate={{ opacity: [1, 0], y: [0, 8] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="h-1.5 w-1.5 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
