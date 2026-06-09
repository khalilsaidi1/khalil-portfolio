'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Check } from 'lucide-react'
import { LinkedinIcon } from '@/components/brand-icons'
import { SectionHeading } from './section-heading'
import { SOCIALS } from '@/lib/portfolio-data'

function Field({
  id,
  label,
  type = 'text',
  textarea,
  value,
  onChange,
}: {
  id: string
  label: string
  type?: string
  textarea?: boolean
  value: string
  onChange: (v: string) => void
}) {
  const shared =
    'peer w-full rounded-xl border border-border bg-white/[0.03] px-4 pb-2 pt-6 text-sm text-foreground outline-none transition-all placeholder-transparent focus:border-accent-blue/60 focus:ring-2 focus:ring-accent-blue/20'
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          rows={4}
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${shared} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={shared}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-xs text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent-blue"
      >
        {label}
      </label>
    </div>
  )
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', message: '' })
    }, 2500)
  }

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Contact" title="Let&apos;s Build Something" />

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-2"
          >
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Have a project, an opportunity, or just want to connect? Drop me a
              message and I&apos;ll get back to you soon.
            </p>

            <a
              href={`mailto:${SOCIALS.email}`}
              className="flex items-center gap-3 rounded-xl border border-border glass p-4 transition-colors hover:border-accent-blue/50"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-accent-blue/15 text-accent-blue">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">
                  Email
                </span>
                <span className="text-sm text-foreground">{SOCIALS.email}</span>
              </span>
            </a>

            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border glass p-4 transition-colors hover:border-accent-purple/50"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-accent-purple/15 text-accent-purple">
                <LinkedinIcon className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">
                  LinkedIn
                </span>
                <span className="text-sm text-foreground">khalil-saidi</span>
              </span>
            </a>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 rounded-3xl border border-border glass p-6 lg:col-span-3"
          >
            <Field
              id="name"
              label="Your Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
            <Field
              id="email"
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
            <Field
              id="message"
              label="Your Message"
              textarea
              value={form.message}
              onChange={(v) => setForm({ ...form, message: v })}
            />
            <button
              type="submit"
              disabled={sent}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-6 py-3 text-sm font-medium text-white shadow-lg shadow-primary/25 transition-transform hover:scale-[1.02] disabled:opacity-80"
            >
              {sent ? (
                <>
                  <Check className="size-4" /> Message Sent
                </>
              ) : (
                <>
                  Send Message
                  <Send className="size-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
