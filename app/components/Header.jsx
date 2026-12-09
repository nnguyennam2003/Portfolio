'use client'
import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { assets } from '@/assets/assets'
import { heroContent, siteConfig } from '@/app/data/content'
import AnchorLink from './AnchorLink'
import { easeOutExpo as ease } from './Reveal'

const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease },
})

// Always-dark hero: a drifting teal glow with film grain, the headline set
// large in the lower left, the way a studio site opens.
export default function Header() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], [0, 160])
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
    const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

    return (
        <header
            id="home"
            ref={ref}
            className="grain relative isolate min-h-svh overflow-hidden bg-ink text-white flex flex-col justify-end px-5 sm:px-8 pt-32 pb-10"
        >
            <motion.div aria-hidden="true" style={{ y: glowY }} className="absolute inset-0 -z-10">
                <div className="drift absolute -top-1/3 left-1/2 -translate-x-1/2 w-[140vw] h-[110vh] rounded-full bg-[radial-gradient(closest-side,#2a5560_0%,#16323a_45%,transparent_100%)] opacity-90 animate-[drift_18s_ease-in-out_infinite]" />
                <div className="drift absolute -bottom-1/3 -right-1/4 w-[70vw] h-[70vh] rounded-full bg-[radial-gradient(closest-side,#1d3b44_0%,transparent_100%)] opacity-70 animate-[drift_24s_ease-in-out_infinite_reverse]" />
            </motion.div>

            <motion.div style={{ y, opacity }} className="w-full max-w-7xl mx-auto">
                <motion.div {...fadeUp(0.2)} className="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-white/60">
                    <Image
                        src={assets.profile_img}
                        alt={`Portrait of ${siteConfig.name}`}
                        priority
                        className="w-9 h-9 rounded-full object-cover"
                        style={{ objectPosition: 'center 30%' }}
                    />
                    {siteConfig.role} · {siteConfig.location}
                </motion.div>

                <h1 className="mt-6 max-w-5xl text-[2.75rem] sm:text-7xl lg:text-[5.5rem] font-display leading-[1.02]">
                    {heroContent.title.map(({ text, accent }, i) => (
                        <span key={`${text}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.08em]">
                            <motion.span
                                initial={{ y: '110%' }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1.3, delay: 0.3 + i * 0.06, ease }}
                                className={`inline-block ${accent ? 'text-white/45' : ''}`}
                            >
                                {text}
                            </motion.span>
                            {i < heroContent.title.length - 1 ? ' ' : ''}
                        </span>
                    ))}
                </h1>

                <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div>
                        <motion.p {...fadeUp(0.9)} className="max-w-md text-white/70">
                            {heroContent.summary}
                        </motion.p>
                        <motion.div {...fadeUp(1)} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
                            <AnchorLink href="/#case-studies" className="link-line group inline-flex items-center gap-2">
                                View case studies
                                <ArrowRight className="w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
                            </AnchorLink>
                            <a href="/resume.pdf" download className="link-line group inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors">
                                Download resume
                                <ArrowUpRight className="w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                            <span className="flex items-center gap-5 text-white/70">
                                <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                    GitHub
                                </a>
                                <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                    LinkedIn
                                </a>
                            </span>
                        </motion.div>
                    </div>

                    <motion.ul {...fadeUp(1.1)} className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-white/15 pt-5">
                        {heroContent.stats.map(({ value, label }) => (
                            <li key={label}>
                                <p className="text-3xl sm:text-4xl font-display leading-none">{value}</p>
                                <p className="mt-2 text-xs leading-4 text-white/50">{label}</p>
                            </li>
                        ))}
                    </motion.ul>
                </div>
            </motion.div>

            <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 1 }}
                className="absolute right-5 sm:right-8 top-1/2 hidden md:flex items-center gap-3 text-xs text-white/60 [writing-mode:vertical-rl]"
            >
                Scroll
                <span className="relative block w-px h-12 bg-white/15 overflow-hidden">
                    <motion.span
                        className="absolute inset-x-0 top-0 h-4 bg-white"
                        animate={{ y: [-16, 48] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </span>
            </motion.div>
        </header>
    )
}
