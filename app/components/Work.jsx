'use client'
import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { assets } from '@/assets/assets'
import { personalProjects, siteConfig } from '@/app/data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Offset gallery: the first project is wide, the second narrower and pushed
// down, so the pair reads like a magazine spread rather than a grid.
const layout = [
    'md:col-span-7',
    'md:col-span-5 md:mt-48',
]

function Project({ project, index }) {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

    return (
        <Reveal as="li" delay={index * 0.1} className={layout[index % layout.length]}>
            <a
                ref={ref}
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Visit"
                aria-label={`Open the ${project.title} demo`}
                className="group block"
            >
                <div className={`relative overflow-hidden rounded-3xl bg-mist dark:bg-white/5 ${index % 2 ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                    <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
                        <Image
                            src={assets[project.imageKey]}
                            alt={`${project.title} preview`}
                            fill
                            sizes="(min-width: 768px) 58vw, 100vw"
                            className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                        />
                    </motion.div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                        <p className="text-xs tabular-nums text-gray-400 dark:text-white/40">({String(index + 1).padStart(2, '0')})</p>
                        <h3 className="mt-1 text-2xl sm:text-3xl font-display">{project.title}</h3>
                        <p className="text-gray-600 dark:text-white/60">{project.description}</p>
                    </div>
                    <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gray-300 transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white dark:border-white/20 dark:group-hover:border-lime dark:group-hover:bg-lime dark:group-hover:text-ink">
                        <ArrowUpRight className="w-5" />
                    </span>
                </div>
            </a>
        </Reveal>
    )
}

export default function Work() {
    return (
        <section id="projects" className="px-5 sm:px-8 py-28 sm:py-40 scroll-mt-16">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    eyebrow="Outside of work"
                    title="Personal"
                    muted="projects."
                    intro="Side projects where I try new tools and practise building complete products."
                />

                <ul className="mt-16 sm:mt-24 grid gap-x-8 gap-y-16 md:grid-cols-12">
                    {personalProjects.map((project, index) => (
                        <Project key={project.title} project={project} index={index} />
                    ))}
                </ul>

                <Reveal className="mt-20 sm:mt-28">
                    <a
                        href={siteConfig.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative isolate flex items-center justify-between gap-6 overflow-hidden border-y border-gray-200 py-8 sm:py-10 dark:border-white/10"
                    >
                        <span
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-out-expo group-hover:scale-y-100 dark:bg-white"
                        />
                        <span className="text-3xl sm:text-6xl font-display transition-[color,translate] duration-700 ease-out-expo group-hover:translate-x-4 group-hover:text-white dark:group-hover:text-ink">
                            More on GitHub
                        </span>
                        <ArrowUpRight className="w-10 h-10 sm:w-14 sm:h-14 shrink-0 transition-[color,rotate,translate] duration-700 ease-out-expo group-hover:-translate-x-4 group-hover:rotate-45 group-hover:text-white dark:group-hover:text-ink" />
                    </a>
                </Reveal>
            </div>
        </section>
    )
}
