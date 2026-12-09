'use client'
import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, LoaderCircle, MoveRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { siteConfig } from '@/app/data/content'
import Magnetic from './Magnetic'
import Reveal, { easeOutExpo } from './Reveal'

// Underlined fields on the dark block: no boxes, just a hairline that brightens on focus.
const field =
    'peer w-full bg-transparent border-b border-white/20 py-3 text-lg text-white outline-none placeholder:text-transparent focus:border-white transition-colors duration-500'
const label =
    'pointer-events-none absolute left-0 top-3 text-white/50 transition-all duration-500 ease-out-expo peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white/60 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs'

const headline = [
    { text: "Let's" },
    { text: 'build' },
    { text: 'something' },
    { text: 'together.', muted: true },
]

const socials = [
    { label: 'GitHub', href: siteConfig.links.github },
    { label: 'LinkedIn', href: siteConfig.links.linkedin },
    { label: 'Resume', href: '/resume.pdf' },
]

function Field({ as: Tag = 'input', name, text, ...props }) {
    return (
        <div className="relative pt-2">
            <Tag id={`contact-${name}`} name={name} placeholder={text} required className={field} {...props} />
            <label htmlFor={`contact-${name}`} className={label}>
                {text}
            </label>
        </div>
    )
}

export default function Contact() {
    const [isSending, setIsSending] = useState(false)
    const [copied, setCopied] = useState(false)

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(siteConfig.email)
            setCopied(true)
            toast.success('Email copied')
            setTimeout(() => setCopied(false), 2000)
        } catch {
            toast.error('Could not copy. Please copy it manually.')
        }
    }

    const onSubmit = async (event) => {
        event.preventDefault()
        setIsSending(true)
        const form = event.target
        const formData = new FormData(form)

        // Web3Forms access keys are public by design; restrict the key to this
        // site's domain in the Web3Forms dashboard to limit spam.
        formData.append('access_key', 'c724dfa7-0af5-4487-bd61-776a497a9fc1')

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            })
            const data = await response.json()

            if (data.success) {
                toast.success('Message sent successfully!')
                form.reset()
            } else {
                toast.error(data.message || 'Something went wrong. Please try again.')
            }
        } catch {
            toast.error('Network error. Please try again.')
        } finally {
            setIsSending(false)
        }
    }

    return (
        <section
            id="contact"
            className="grain relative isolate overflow-hidden bg-ink text-white px-5 sm:px-8 pt-28 sm:pt-40 pb-20 scroll-mt-16 dark:border-t dark:border-white/10"
        >
            <div
                aria-hidden="true"
                className="drift absolute top-1/4 left-1/2 -z-10 w-[120vw] h-[80vh] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,#1f4049_0%,transparent_100%)] opacity-70 animate-[drift_22s_ease-in-out_infinite]"
            />

            <div className="max-w-7xl mx-auto">
                <Reveal as="p" className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/50">
                    <span aria-hidden="true" className="relative flex w-2 h-2">
                        <span className="absolute inset-0 rounded-full bg-lime animate-ping opacity-60" />
                        <span className="relative w-2 h-2 rounded-full bg-lime" />
                    </span>
                    Available for frontend roles
                </Reveal>

                <motion.h2
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ staggerChildren: 0.07 }}
                    className="mt-6 max-w-6xl text-6xl sm:text-8xl lg:text-[8.5rem] font-display leading-[0.95]"
                >
                    {headline.map(({ text, muted }, i) => (
                        <span key={text} className="inline-block overflow-hidden align-bottom pb-[0.08em]">
                            <motion.span
                                variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
                                transition={{ duration: 1.2, ease: easeOutExpo }}
                                className={`inline-block ${muted ? 'text-white/35' : ''}`}
                            >
                                {text}
                            </motion.span>
                            {i < headline.length - 1 ? '\u00a0' : ''}
                        </span>
                    ))}
                </motion.h2>

                <div className="mt-20 sm:mt-28 grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24 border-t border-white/10 pt-12">
                    <Reveal className="flex flex-col gap-10">
                        <div>
                            <p className="text-xs uppercase tracking-[0.14em] text-white/50">Write to me</p>
                            <button
                                type="button"
                                onClick={copyEmail}
                                aria-label={`Copy email address ${siteConfig.email}`}
                                className="group mt-4 flex items-center gap-4 text-left cursor-pointer"
                            >
                                <span className="link-line break-all text-2xl sm:text-4xl font-display">{siteConfig.email}</span>
                                <span className="grid place-items-center w-10 h-10 shrink-0 rounded-full border border-white/20 transition duration-500 ease-out-expo group-hover:bg-lime group-hover:border-lime group-hover:text-ink">
                                    {copied ? <Check className="w-4" /> : <Copy className="w-4" />}
                                </span>
                            </button>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-[0.14em] text-white/50">Elsewhere</p>
                            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                                {socials.map(({ label: name, href }) => (
                                    <li key={name}>
                                        <a
                                            href={href}
                                            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : { download: true })}
                                            className="group inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                                        >
                                            {name}
                                            <ArrowUpRight className="w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p className="max-w-sm text-white/50">
                            Based in {siteConfig.location}. I usually reply within a day.
                        </p>
                    </Reveal>

                    <Reveal as="form" onSubmit={onSubmit} delay={0.15} className="flex flex-col gap-8">
                        <p className="text-xs uppercase tracking-[0.14em] text-white/50">Or send a message</p>
                        <div className="grid gap-8 sm:grid-cols-2">
                            <Field name="name" text="Your name" type="text" autoComplete="name" />
                            <Field name="email" text="Your email" type="email" autoComplete="email" />
                        </div>
                        <Field as="textarea" name="message" text="Your message" rows={4} className={`${field} resize-none`} />
                        <div className="flex justify-end">
                            <Magnetic>
                                <button
                                    type="submit"
                                    disabled={isSending}
                                    className="group py-3.5 px-8 flex items-center gap-3 rounded-full bg-lime text-ink font-medium transition-colors duration-500 hover:bg-white cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                                >
                                    Send message
                                    {isSending ? (
                                        <LoaderCircle className="w-5 animate-spin" />
                                    ) : (
                                        <MoveRight className="w-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
                                    )}
                                </button>
                            </Magnetic>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
