"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    title: "Happy People",
    description: "Creating human-centered environments where communities thrive and quality of life is paramount.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
      </svg>
    ),
    title: "Friendly Streets",
    description: "Designing streets that prioritize walkability, cycling, and safe, accessible movement for all.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Sustainable Cities",
    description: "Building carbon-neutral, energy-efficient cities that preserve ecosystems and green spaces.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-surface py-28 lg:py-36">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-emerald-50 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Our Vision
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Shaping the Future of
            <br />
            <span className="gradient-text">Urban Living</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Street Matrix is the brainchild of passionate individuals who strive
            to make cities more livable and sustainable. We work towards
            achieving this vision through expertise in Urban Planning, Mobility,
            Safety, Smart Tech, and more.
          </p>
        </motion.div>

        {/* Vision Pillars */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-20 grid gap-8 md:grid-cols-3"
        >
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="gradient-border group"
            >
              <div className="relative flex flex-col gap-5 rounded-2xl bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-emerald-500/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary-light/10 text-primary transition-colors group-hover:from-primary group-hover:to-primary-light group-hover:text-white">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Sustainability highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-emerald-950 p-10 lg:p-16"
        >
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold text-white lg:text-3xl">
                What does a sustainable city look like?
              </h3>
              <p className="mt-6 leading-relaxed text-slate-300">
                We strive to maximize energy efficiency, promote
                carbon-neutrality, reduce pollution, decrease transport needs,
                encourage walking and cycling, provide efficient sustainable
                transport, preserve ecosystems and green space, emphasize design
                scalability, and promote livable, community-oriented human
                environments.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Energy Efficiency", icon: "bolt" },
                { label: "Carbon Neutral", icon: "leaf" },
                { label: "Green Transport", icon: "bike" },
                { label: "Ecosystem Care", icon: "tree" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20">
                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-sm font-medium text-white">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
