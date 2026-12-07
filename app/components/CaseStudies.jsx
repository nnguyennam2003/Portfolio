import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { caseStudies } from '@/app/data/content'
import CaseVisual from './CaseVisual'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

export default function CaseStudies() {
    return (
        <section id="case-studies" className="px-5 sm:px-8 py-24 scroll-mt-16">
            <div className="max-w-5xl mx-auto">
                <div className="text-center">
                    <Reveal as="p" className="text-lg font-ovo mb-2">
                        Problems I solved
                    </Reveal>
                    <Reveal as="h2" delay={0.1} className="text-5xl sm:text-6xl font-ovo">
                        Case studies
                    </Reveal>
                    <Reveal as="p" delay={0.2} className="mt-5 text-gray-600 dark:text-gray-300">
                        Three hard problems from TRIPTECH, in depth.
                    </Reveal>
                </div>

                <ul className="mt-14 flex flex-col gap-8">
                    {caseStudies.map((study, index) => (
                        <li
                            key={study.slug}
                            style={{ top: `${96 + index * 22}px` }}
                            className="md:sticky"
                        >
                            <SpotlightCard
                                as={Link}
                                href={`/case-studies/${study.slug}`}
                                className="group grid md:grid-cols-[1.15fr_1fr] gap-8 items-stretch rounded-3xl border border-gray-300 bg-white p-6 sm:p-9 shadow-xl shadow-fuchsia-900/5 dark:bg-[#1d1a4a] dark:border-white/15"
                            >
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-4">
                                        <span className="text-outline text-6xl font-ovo leading-none text-gray-400 dark:text-gray-400">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <span className="text-xs px-3 py-1 rounded-full border border-fuchsia-600 text-fuchsia-700 dark:border-fuchsia-300 dark:text-fuchsia-300">
                                            {study.kicker}
                                        </span>
                                    </div>

                                    <h3 className="mt-6 text-2xl sm:text-3xl font-ovo leading-tight">{study.title}</h3>
                                    <p className="mt-3 text-gray-600 dark:text-gray-300">{study.blurb}</p>

                                    <ul className="flex flex-wrap gap-2 mt-5">
                                        {study.tags.map((tag) => (
                                            <li
                                                key={tag}
                                                className="text-xs px-3 py-1 rounded-full bg-black/5 leading-5 dark:bg-white/10"
                                            >
                                                {tag}
                                            </li>
                                        ))}
                                    </ul>

                                    <span className="mt-auto pt-8 inline-flex items-center gap-2 font-semibold">
                                        Read case study
                                        <ArrowRight className="w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                                    </span>
                                </div>

                                <CaseVisual type={study.visual} />
                            </SpotlightCard>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
