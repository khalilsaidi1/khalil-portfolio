'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from './section-heading'
import { SKILL_CATEGORIES } from '@/lib/portfolio-data'

export function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Skills" title="Technologies I Work With" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (ci % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border glass p-6 transition-colors hover:border-accent-purple/40"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-accent-purple/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-foreground">
                {cat.title}
              </h3>

              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="text-foreground">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: 0.2 + si * 0.1,
                          ease: 'easeOut',
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-purple"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
