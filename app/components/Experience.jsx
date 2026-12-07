'use client'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { experience } from '@/app/data/content'
import Reveal from './Reveal'
import TechIcon from './TechIcon'
import SpotlightCard from './SpotlightCard'

const cardClass =
    'rounded-2xl border border-gray-300 bg-white/60 backdrop-blur p-6 sm:p-7 dark:bg-white/5 dark:border-white/15'

function Highlights({ items }) {
    const [open, setOpen] = useState(0)

    return (
        <ul className="mt-6 border-t border-gray-300/70 dark:border-white/10">
            {items.map((item, index) => {
                const isOpen = open === index
                const panelId = `highlight-${index}`
                return (
                    <li key={item.label} className="border-b border-gray-300/70 dark:border-white/10">
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpen(isOpen ? -1 : index)}
                            className="w-full flex items-center justify-between gap-4 py-3.5 text-left cursor-pointer group"
                        >
                            <span className="flex items-center gap-4">
                                <span className="text-xs tabular-nums text-gray-500 dark:text-gray-400">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="font-medium group-hover:text-fuchsia-700 dark:group-hover:text-fuchsia-300 transition-colors">
                                    {item.label}
                                </span>
                            </span>
                            <ChevronDown
                                className={`w-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                            />
                        </button>
                        <div
                            id={panelId}
                            inert={!isOpen}
                            className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                            }`}
                        >
                            <div className="overflow-hidden">
                                <p className="pb-4 pl-9 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                    {item.text}
                                </p>
                                {item.caseStudy && (
                                    <Link
                                        href={`/case-studies/${item.caseStudy}`}
                                        className="mb-4 ml-9 inline-flex items-center gap-1 text-sm font-semibold text-fuchsia-700 hover:underline dark:text-fuchsia-300"
                                    >
                                        Read the case study <ArrowUpRight className="w-4" />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}

export default function Experience() {
    const listRef = useRef(null)
    const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
    const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })

    return (
        <section id="experience" className="relative px-5 sm:px-8 py-24 scroll-mt-16">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16">
                <div className="lg:sticky lg:top-28 self-start">
                    <Reveal as="p" className="text-lg font-ovo mb-2">
                        Where I have worked
                    </Reveal>
                    <Reveal as="h2" delay={0.1} className="text-5xl sm:text-6xl font-ovo">
                        Experience
                    </Reveal>
                    <Reveal as="p" delay={0.2} className="mt-5 text-gray-600 dark:text-gray-300 max-w-xs">
                        From internships to a multi-tenant SaaS platform.
                    </Reveal>
                </div>

                <div ref={listRef} className="relative pl-8 sm:pl-10">
                    <span aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px bg-gray-300 dark:bg-white/20" />
                    <motion.span
                        aria-hidden="true"
                        style={{ scaleY }}
                        className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-fuchsia-600 dark:bg-fuchsia-300"
                    />

                    <ol className="flex flex-col gap-8">
                        {experience.map((job, index) => (
                            <Reveal as="li" key={`${job.company}-${job.period}`} className="relative">
                                <span
                                    aria-hidden="true"
                                    className={`absolute -left-8 sm:-left-10 top-7 w-[15px] h-[15px] rounded-full border-2 border-fuchsia-600 ${
                                        index === 0 ? 'bg-fuchsia-600' : 'bg-white dark:bg-darkTheme'
                                    }`}
                                />
                                <SpotlightCard className={cardClass}>
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                        <div>
                                            <h3 className="text-xl sm:text-2xl font-semibold leading-7">{job.role}</h3>
                                            <p className="text-gray-600 dark:text-gray-300">{job.company}</p>
                                        </div>
                                        <p className="self-start text-xs px-3 py-1 rounded-full border border-gray-400 whitespace-nowrap">
                                            {job.period}
                                        </p>
                                    </div>

                                    {job.project && (
                                        <p className="mt-4 font-ovo text-gray-700 dark:text-gray-200">{job.project}</p>
                                    )}

                                    {job.stack && (
                                        <ul className="flex flex-wrap gap-2 mt-4">
                                            {job.stack.map((tech) => (
                                                <li
                                                    key={tech}
                                                    className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-black/5 leading-5 dark:bg-white/10"
                                                >
                                                    <TechIcon name={tech} size={14} />
                                                    {tech}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {job.highlights ? (
                                        <Highlights items={job.highlights} />
                                    ) : (
                                        <ul className="mt-5 flex flex-col gap-2 list-disc pl-5 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                            {job.bullets.map((bullet) => (
                                                <li key={bullet}>{bullet}</li>
                                            ))}
                                        </ul>
                                    )}
                                </SpotlightCard>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}
