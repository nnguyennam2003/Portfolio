'use client'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { experience } from '@/app/data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TechIcon from './TechIcon'

const year = (period) => period.match(/\d{4}/g)?.join(' – ') ?? period

function Details({ job }) {
    return (
        <div className="grid gap-10 pb-12 pt-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:pl-[calc(140px+2rem)]">
            <div>
                <p className="text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-white/50">{job.period}</p>
                {job.project && <p className="mt-4 text-xl font-display leading-snug">{job.project}</p>}
                {job.stack && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                        {job.stack.map((tech) => (
                            <li
                                key={tech}
                                className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1 text-xs leading-5 dark:border-white/15"
                            >
                                <TechIcon name={tech} size={14} />
                                {tech}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {job.highlights ? (
                <ol className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                    {job.highlights.map((item, i) => (
                        <li key={item.label} className="border-t border-gray-200 pt-4 dark:border-white/10">
                            <p className="flex items-baseline gap-3 font-medium">
                                <span className="text-xs tabular-nums text-gray-400 dark:text-white/40">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                {item.label}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-white/60">{item.text}</p>
                            {item.caseStudy && (
                                <Link
                                    href={`/case-studies/${item.caseStudy}`}
                                    className="group mt-3 inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1 text-xs font-medium text-ink"
                                >
                                    Read the case study
                                    <ArrowUpRight className="w-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </Link>
                            )}
                        </li>
                    ))}
                </ol>
            ) : (
                <ul className="flex flex-col gap-4">
                    {job.bullets.map((bullet) => (
                        <li key={bullet} className="border-t border-gray-200 pt-4 text-gray-600 dark:border-white/10 dark:text-white/60">
                            {bullet}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

// An index of roles: each row is a big company name; hovering fills the row
// with ink, clicking opens the role's details underneath.
export default function Experience() {
    const [open, setOpen] = useState(0)

    return (
        <section id="experience" className="px-5 sm:px-8 py-28 sm:py-40 scroll-mt-16">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    eyebrow="Where I have worked"
                    title="Experience"
                    muted="so far."
                    intro="From internships to a multi-tenant SaaS platform. Open a role to see what I shipped."
                />

                <ol className="mt-16 sm:mt-24 border-t border-gray-200 dark:border-white/10">
                    {experience.map((job, index) => {
                        const isOpen = open === index
                        const panelId = `role-${index}`
                        return (
                            <Reveal as="li" key={`${job.company}-${job.period}`} delay={index * 0.08} className="border-b border-gray-200 dark:border-white/10">
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    onClick={() => setOpen(isOpen ? -1 : index)}
                                    className="group relative isolate grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1 py-7 text-left sm:py-9 lg:grid-cols-[140px_minmax(0,1.4fr)_minmax(0,1fr)_auto]"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`absolute -inset-x-5 sm:-inset-x-8 inset-y-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-out-expo dark:bg-white ${
                                            isOpen ? '' : 'group-hover:scale-y-100'
                                        }`}
                                    />
                                    <span className={`order-2 col-span-2 text-sm tabular-nums text-gray-500 transition-colors duration-500 lg:order-none lg:col-span-1 dark:text-white/50 ${isOpen ? '' : 'group-hover:text-white/60 dark:group-hover:text-ink/60'}`}>
                                        {year(job.period)}
                                    </span>
                                    <span className={`text-3xl sm:text-5xl lg:text-6xl font-display leading-none transition-[color,translate] duration-700 ease-out-expo ${isOpen ? '' : 'group-hover:translate-x-3 group-hover:text-white dark:group-hover:text-ink'}`}>
                                        {job.company}
                                    </span>
                                    <span className={`order-3 col-span-2 text-gray-600 transition-colors duration-500 lg:order-none lg:col-span-1 dark:text-white/60 ${isOpen ? '' : 'group-hover:text-white/80 dark:group-hover:text-ink/70'}`}>
                                        {job.role}
                                    </span>
                                    <span
                                        className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-700 ease-out-expo ${
                                            isOpen
                                                ? 'rotate-45 border-ink bg-ink text-white dark:border-lime dark:bg-lime dark:text-ink'
                                                : 'border-gray-300 group-hover:border-white/40 group-hover:text-white dark:border-white/20 dark:group-hover:border-ink/30 dark:group-hover:text-ink'
                                        }`}
                                    >
                                        <Plus className="w-5" />
                                    </span>
                                </button>

                                <div
                                    id={panelId}
                                    inert={!isOpen}
                                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${
                                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <Details job={job} />
                                    </div>
                                </div>
                            </Reveal>
                        )
                    })}
                </ol>
            </div>
        </section>
    )
}
