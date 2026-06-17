"use client";

import { motion } from "framer-motion";

export default function Partners() {
  return (
    <section id="partners" className="relative overflow-hidden bg-surface py-28 lg:py-36">
      <div className="absolute top-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-50 blur-3xl" />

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
              Industry
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Our <span className="gradient-text">Partners</span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-muted">
            We strategically collaborate with companies, communities, and
            individuals across diverse fields. Together we ideate, experiment,
            explore, and bring ideas to life.
          </p>
        </motion.div>

        {/* Partner collaboration visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mt-16 grid gap-8 md:grid-cols-3"
        >
          {[
            {
              title: "Sustainable Startups",
              description:
                "Helping sustainable technology startups build their brand with our expert knowledge in Urban Planning, Design & Mobility.",
              icon: (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              ),
            },
            {
              title: "Government Bodies",
              description:
                "Partnering with government agencies and municipal corporations to design better, safer, and more equitable cities.",
              icon: (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
                </svg>
              ),
            },
            {
              title: "Research Institutions",
              description:
                "Collaborating with academic and research institutions to drive evidence-based approaches to urban development challenges.",
              icon: (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              ),
            },
          ].map((partner, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="group flex flex-col items-center gap-6 rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-sm transition-all hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-100/50"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary-light/10 text-primary transition-all group-hover:from-primary group-hover:to-primary-light group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/25">
                {partner.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground">
                {partner.title}
              </h3>
              <p className="leading-relaxed text-muted">{partner.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Connectrades section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-10 text-center lg:p-16"
        >
          <h3 className="text-2xl font-bold text-foreground">Connectrades</h3>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Our collaborative platform connecting sustainable businesses with
            urban planners, designers, and mobility experts to create impactful
            partnerships that drive positive change in cities.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-light px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
          >
            Partner With Us
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
