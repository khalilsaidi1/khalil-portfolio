'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { SOCIALS } from '@/lib/portfolio-data'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export function Hero() {
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-20"
    >
      {/* Animated gradient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 top-10 size-[28rem] rounded-full bg-accent-blue/25 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 bottom-0 size-[32rem] rounded-full bg-accent-purple/25 blur-[130px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] [background-size:34px_34px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-5xl text-center"
      >
        <motion.div
          variants={item}
          className="mx-auto inline-flex items-center gap-2 rounded-full glass border border-border px-4 py-1.5 text-xs text-muted-foreground"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-blue opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-accent-blue" />
          </span>
          Available for internships &amp; freelance work
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 text-balance text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl"
        >
          Khalil <span className="text-gradient">Saidi</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-4 text-lg font-medium text-muted-foreground sm:text-xl"
        >
          Software Engineering Student at ESPRIT
        </motion.p>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground"
        >
          Passionate about building modern web applications, desktop software,
          and innovative digital experiences through clean design and scalable
          technologies.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button
            onClick={() => go('projects')}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-6 py-3 text-sm font-medium text-white shadow-lg shadow-primary/25 transition-transform hover:scale-105"
          >
            View Projects
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => go('contact')}
            className="inline-flex items-center gap-2 rounded-xl glass border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent-blue/50"
          >
            Contact Me
          </button>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex items-center justify-center gap-4"
        >
          {[
            { Icon: LinkedinIcon, href: SOCIALS.linkedin, label: 'LinkedIn' },
            { Icon: GithubIcon, href: SOCIALS.github, label: 'GitHub' },
            { Icon: Mail, href: `mailto:${SOCIALS.email}`, label: 'Email' },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="grid size-11 place-items-center rounded-xl glass border border-border text-muted-foreground transition-all hover:-translate-y-1 hover:border-accent-blue/50 hover:text-foreground"
            >
              <Icon className="size-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
