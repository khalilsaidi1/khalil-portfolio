'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { SectionHeading } from './section-heading'
import { PROJECTS } from '@/lib/portfolio-data'
import { SOCIALS } from '@/lib/portfolio-data'

export function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Projects" title="Selected Work" />

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className={`group relative rounded-3xl p-px transition-transform duration-300 hover:-translate-y-1 ${
                i === 0 ? 'md:col-span-2' : ''
              }`}
              style={{
                background:
                  'linear-gradient(135deg, color-mix(in oklch, var(--accent-blue) 50%, transparent), transparent 40%, color-mix(in oklch, var(--accent-purple) 50%, transparent))',
              }}
            >
              <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent-blue/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Preview area */}
                <div className="relative mb-6 flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-border bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.18),transparent_60%)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:22px_22px]" />
                  <span className="relative font-mono text-3xl font-bold tracking-tight text-gradient">
                    {project.title.split(' ')[0]}
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-white/5 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={SOCIALS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-white/5 px-4 py-2 text-sm font-medium transition-colors hover:border-accent-blue/50"
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-blue to-accent-purple px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105"
                  >
                    <ExternalLink className="size-4" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
