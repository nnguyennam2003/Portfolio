'use client'
import React, { useState } from 'react'
import { Check, Copy, Github, Linkedin, LoaderCircle, MoveRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { siteConfig } from '@/app/data/content'
import Magnetic from './Magnetic'
import Reveal from './Reveal'

const field =
    'w-full p-3.5 outline-none border border-gray-300 placeholder:text-gray-500 rounded-xl bg-white/80 focus:border-fuchsia-600 focus:ring-2 focus:ring-fuchsia-600/20 transition dark:bg-white/5 dark:border-white/15 dark:placeholder:text-gray-300 dark:focus:border-fuchsia-300'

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
        <section id="contact" className="px-5 sm:px-8 py-24 scroll-mt-16">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
                <div>
                    <Reveal as="p" className="text-lg font-ovo mb-2">
                        Connect with me
                    </Reveal>
                    <Reveal as="h2" delay={0.1} className="text-5xl sm:text-6xl font-ovo leading-[1.05]">
                        Let&apos;s build something <span className="text-gradient">together.</span>
                    </Reveal>
                    <Reveal as="p" delay={0.2} className="mt-5 text-gray-600 dark:text-gray-300 max-w-sm">
                        Open to frontend roles and interesting projects.
                    </Reveal>

                    <Reveal delay={0.3} className="mt-8 flex flex-col items-start gap-6">
                        <button
                            type="button"
                            onClick={copyEmail}
                            aria-label={`Copy email address ${siteConfig.email}`}
                            className="group flex items-center gap-3 rounded-full border border-gray-400 pl-6 pr-3 py-2 hover:bg-lightHover transition dark:hover:bg-darkButton cursor-pointer"
                        >
                            <span className="break-all text-left">{siteConfig.email}</span>
                            <span className="grid place-items-center w-9 h-9 rounded-full bg-black text-white dark:bg-darkButton group-hover:bg-lime-300 group-hover:text-black transition">
                                {copied ? <Check className="w-4" /> : <Copy className="w-4" />}
                            </span>
                        </button>

                        <ul className="flex items-center gap-4">
                            <li>
                                <a
                                    href={siteConfig.links.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="grid place-items-center w-11 h-11 rounded-full border border-gray-400 hover:bg-lightHover transition dark:hover:bg-darkButton"
                                >
                                    <Github className="w-5" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={siteConfig.links.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="grid place-items-center w-11 h-11 rounded-full border border-gray-400 hover:bg-lightHover transition dark:hover:bg-darkButton"
                                >
                                    <Linkedin className="w-5" />
                                </a>
                            </li>
                        </ul>
                    </Reveal>
                </div>

                <Reveal
                    as="form"
                    onSubmit={onSubmit}
                    delay={0.15}
                    className="rounded-3xl border border-gray-300 bg-white/60 backdrop-blur p-6 sm:p-8 dark:bg-white/5 dark:border-white/15"
                >
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                        <input type="text" name="name" placeholder="Your name" aria-label="Your name" required className={field} />
                        <input type="email" name="email" placeholder="Your email" aria-label="Your email" required className={field} />
                    </div>
                    <textarea rows={6} name="message" placeholder="Your message" aria-label="Your message" required className={field}></textarea>
                    <div className="mt-5 flex justify-end">
                        <Magnetic>
                            <button
                                type="submit"
                                disabled={isSending}
                                className="py-3 px-8 flex items-center gap-2 bg-black text-white rounded-full duration-500 dark:bg-darkButton dark:hover:bg-darkHover cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                            >
                                Send message {isSending ? <LoaderCircle className="w-5 animate-spin" /> : <MoveRight className="w-5" />}
                            </button>
                        </Magnetic>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
