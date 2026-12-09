'use client'
import { motion } from 'motion/react'
import { easeOutExpo } from './Reveal'

// Section intro: a small uppercase label, then a large headline whose words
// slide up out of a mask. `muted` is rendered in grey after `title`, so a
// heading reads like "Selected *case studies*".
export default function SectionHeading({ eyebrow, title, muted, intro, className = '' }) {
    const words = [
        ...title.split(' ').map((text) => ({ text, muted: false })),
        ...(muted ? muted.split(' ').map((text) => ({ text, muted: true })) : []),
    ]

    return (
        <div className={`grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)] lg:items-end ${className}`}>
            <div>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8 }}
                    className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-white/50"
                >
                    <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-ink dark:bg-lime" />
                    {eyebrow}
                </motion.p>
                <motion.h2
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ staggerChildren: 0.06 }}
                    className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-display leading-[1.02]"
                >
                    {words.map(({ text, muted: isMuted }, i) => (
                        <span key={`${text}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.08em]">
                            <motion.span
                                variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
                                transition={{ duration: 1.1, ease: easeOutExpo }}
                                className={`inline-block ${isMuted ? 'text-gradient' : ''}`}
                            >
                                {text}
                            </motion.span>
                            {i < words.length - 1 ? ' ' : ''}
                        </span>
                    ))}
                </motion.h2>
            </div>
            {intro && (
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 1, delay: 0.25, ease: easeOutExpo }}
                    className="max-w-sm text-gray-600 dark:text-white/60 lg:justify-self-end"
                >
                    {intro}
                </motion.p>
            )}
        </div>
    )
}
