'use client'

import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { TIMELINE } from '@/lib/portfolio-data'

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Journey" title="Education & Experience" />

        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-accent-blue via-accent-purple to-transparent md:left-1/2" />

          <div className="space-y-10">
            {TIMELINE.map((entry, i) => (
              <motion.div
                key={entry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className={`relative pl-12 md:w-1/2 md:pl-0 ${
                  i % 2 === 0
                    ? 'md:pr-12 md:text-right'
                    : 'md:ml-auto md:pl-12'
                }`}
              >
                {/* node */}
                <span
                  className={`absolute left-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-gradient-to-br from-accent-blue to-accent-purple ring-4 ring-background md:left-auto ${
                    i % 2 === 0
                      ? 'md:-right-3 md:translate-x-1/2'
                      : 'md:-left-3 md:-translate-x-1/2'
                  }`}
                >
                  <GraduationCap className="size-3 text-white" />
                </span>

                <div className="glass rounded-2xl border border-border p-5 transition-colors hover:border-accent-blue/40">
                  <span className="text-xs font-medium uppercase tracking-wider text-gradient">
                    {entry.period}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">
                    {entry.title}
                  </h3>
                  <p className="text-sm font-medium text-accent-blue">
                    {entry.org}
                  </p>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
