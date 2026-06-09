'use client'

import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { SOCIALS } from '@/lib/portfolio-data'

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2 text-sm">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple text-xs font-bold text-white">
            KS
          </span>
          <span className="font-medium">Khalil Saidi</span>
        </div>

        <div className="flex items-center gap-3">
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
              className="grid size-10 place-items-center rounded-xl border border-border text-muted-foreground transition-all hover:-translate-y-1 hover:border-accent-blue/50 hover:text-foreground"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Khalil Saidi. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
