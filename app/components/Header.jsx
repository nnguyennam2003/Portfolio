'use client'
import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, Download, Github, Linkedin, Sparkles } from 'lucide-react'
import { assets } from '@/assets/assets'
import { heroContent, siteConfig } from '@/app/data/content'
import AnchorLink from './AnchorLink'
import Magnetic from './Magnetic'
import TechIcon from './TechIcon'

const ease = [0.22, 1, 0.36, 1]

const badges = [
    { label: 'React', className: 'top-2 -left-16 sm:-left-24', delay: '0s' },
    { label: 'TypeScript', className: 'top-16 -right-20 sm:-right-28', delay: '-2s' },
    { label: 'AI', className: '-bottom-1 -left-6 sm:-left-12', delay: '-4s' },
]

export default function Header() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], [0, 120])
    const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

    return (
        <header
            id="home"
            ref={ref}
            className="relative min-h-screen flex items-center justify-center px-5 pt-28 pb-16"
        >
            <motion.div style={{ y, opacity }} className="w-full max-w-4xl mx-auto text-center flex flex-col items-center gap-5">
                <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.9, ease }}
                    className="relative"
                >
                    <span
                        aria-hidden="true"
                        className="absolute -inset-2 rounded-full border border-dashed border-fuchsia-600 animate-[spin_30s_linear_infinite] dark:border-fuchsia-300"
                    />
                    <Image
                        src={assets.profile_img}
                        alt={`Portrait of ${siteConfig.name}`}
                        priority
                        className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-white dark:border-darkTheme"
                        style={{ objectPosition: 'center 30%' }}
                    />
                    {badges.map(({ label, className, delay }) => (
                        <span
                            key={label}
                            aria-hidden="true"
                            style={{ animationDelay: delay }}
                            className={`float absolute ${className} text-xs px-3 py-1 rounded-full border border-gray-300 bg-white/80 backdrop-blur shadow-sm flex items-center gap-1.5 dark:bg-darkButton/80 dark:border-white/20`}
                        >
                            {label === 'AI' ? <Sparkles className="w-3.5 text-fuchsia-600 dark:text-fuchsia-300" /> : <TechIcon name={label} size={14} />}
                            {label}
                        </span>
                    ))}
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.6 }}
                    className="flex items-center gap-2 text-xl font-ovo"
                >
                    {heroContent.eyebrow}
                    <Image src={assets.hand_icon} alt="" className="w-6" />
                </motion.p>

                <h1 className="font-ovo text-4xl sm:text-6xl lg:text-7xl leading-[1.08]">
                    {heroContent.title.map(({ text, accent }, i) => (
                        <span key={`${text}-${i}`} className="inline-block overflow-hidden align-bottom pb-2">
                            <motion.span
                                initial={{ y: '115%' }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.85, delay: 0.35 + i * 0.07, ease }}
                                className={`inline-block ${accent ? 'text-gradient' : ''}`}
                            >
                                {text}
                            </motion.span>
                            {i < heroContent.title.length - 1 ? ' ' : ''}
                        </span>
                    ))}
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.6 }}
                    className="max-w-xl font-ovo text-gray-700 dark:text-gray-200"
                >
                    {heroContent.summary}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.6 }}
                    className="flex flex-col sm:flex-row items-center gap-4 mt-2"
                >
                    <Magnetic>
                        <AnchorLink
                            href="/#case-studies"
                            className="px-9 py-3 rounded-full bg-black text-white flex items-center gap-2 dark:bg-darkButton"
                        >
                            View case studies <ArrowDown className="w-4" />
                        </AnchorLink>
                    </Magnetic>
                    <Magnetic>
                        <a
                            href="/resume.pdf"
                            download
                            className="px-9 py-3 rounded-full border border-gray-500 flex items-center gap-2 backdrop-blur-sm dark:border-white"
                        >
                            My resume <Download className="w-4" />
                        </a>
                    </Magnetic>
                    <div className="flex items-center gap-5 sm:ml-2">
                        <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github />
                        </a>
                        <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <Linkedin />
                        </a>
                    </div>
                </motion.div>

                <motion.ul
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.25, duration: 0.7 }}
                    className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-xl mt-6"
                >
                    {heroContent.stats.map(({ value, label }) => (
                        <li
                            key={label}
                            className="rounded-2xl border border-gray-300 bg-white/50 backdrop-blur px-3 py-4 dark:bg-white/5 dark:border-white/15"
                        >
                            <p className="text-2xl sm:text-3xl font-ovo leading-none">{value}</p>
                            <p className="mt-2 text-xs leading-4 text-gray-600 dark:text-gray-300">{label}</p>
                        </li>
                    ))}
                </motion.ul>
            </motion.div>

            <div aria-hidden="true" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-gray-500 dark:text-gray-300">
                <span>Scroll</span>
                <span className="relative block h-8 w-px bg-gray-300 overflow-hidden dark:bg-white/20">
                    <motion.span
                        className="absolute inset-x-0 top-0 h-3 bg-fuchsia-600 dark:bg-fuchsia-300"
                        animate={{ y: [-12, 32] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </span>
            </div>
        </header>
    )
}
