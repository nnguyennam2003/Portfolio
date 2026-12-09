'use client'
import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { assets } from '@/assets/assets'
import { personalProjects, siteConfig, uiTemplates } from '@/app/data/content'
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
                        <h4 className="mt-1 text-2xl sm:text-3xl font-display">{project.title}</h4>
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

// Part label: "(01) UI Templates" on the left, a short note on the right.
function PartHeader({ index, title, note }) {
    return (
        <Reveal className="mt-20 sm:mt-28 flex flex-col gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:items-end sm:justify-between dark:border-white/10">
            <h3 className="flex items-baseline gap-4 text-3xl sm:text-5xl font-display">
                <span className="text-sm tabular-nums tracking-normal text-gray-400 dark:text-white/40">({index})</span>
                {title}
            </h3>
            <p className="max-w-xs text-sm text-gray-600 sm:text-right dark:text-white/60">{note}</p>
        </Reveal>
    )
}

// Layout of the three template cards: a tall one on the left, two stacked on the right.
const templateLayout = [
    'lg:col-span-7 lg:row-span-2',
    'lg:col-span-5',
    'lg:col-span-5',
]

// A browser window showing a full-page screenshot. Hovering pans slowly from
// the top of the page to the bottom, like scrolling through the live site.
function TemplateCard({ template, index }) {
    const host = new URL(template.url).host
    const tall = index === 0

    return (
        <Reveal as="li" delay={index * 0.08} className={`flex ${templateLayout[index] ?? 'lg:col-span-6'}`}>
            <a
                href={template.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Live"
                aria-label={`Open the ${template.title} template`}
                className="group flex w-full flex-col"
            >
                <div className={`flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-mist shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 dark:border-white/10 dark:bg-ink-2 ${tall ? 'flex-1' : ''}`}>
                    <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 dark:border-white/10">
                        <span aria-hidden="true" className="flex gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-white/20" />
                            <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-white/20" />
                            <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-white/20" />
                        </span>
                        <span className="mx-auto max-w-[70%] truncate rounded-full bg-white px-4 py-1 text-xs text-gray-500 dark:bg-white/10 dark:text-white/50">
                            {host}
                        </span>
                        <span aria-hidden="true" className="w-[42px]" />
                    </div>
                    <div className={`relative overflow-hidden ${tall ? 'aspect-[16/11] lg:aspect-auto lg:flex-1 lg:min-h-[520px]' : 'aspect-[16/11]'}`}>
                        <Image
                            src={assets[template.imageKey]}
                            alt={`${template.title} landing page`}
                            fill
                            sizes={tall ? '(min-width: 1024px) 56vw, 100vw' : '(min-width: 1024px) 40vw, 100vw'}
                            className="object-cover object-[50%_0%] transition-[object-position] duration-[7000ms] ease-in-out group-hover:object-[50%_100%]"
                        />
                    </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-white/50">{template.category}</p>
                        <p className="mt-1 text-2xl sm:text-3xl font-display">{template.title}</p>
                        <p className="mt-1 max-w-md text-sm text-gray-600 dark:text-white/60">{template.description}</p>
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
                    eyebrow="Selected work"
                    title="Things I've"
                    muted="built."
                    intro="Landing-page templates built for polish, and full apps built to be used."
                />

                <PartHeader
                    index="01"
                    title="UI Templates"
                    note="Responsive landing pages I built from design to code. Hover a card to scroll through the page."
                />
                <ul className="mt-10 grid gap-x-6 gap-y-14 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
                    {uiTemplates.map((template, index) => (
                        <TemplateCard key={template.title} template={template} index={index} />
                    ))}
                </ul>

                <PartHeader
                    index="02"
                    title="Apps"
                    note="Complete web apps with real flows: catalogue, cart and checkout."
                />
                <ul className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-12">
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
