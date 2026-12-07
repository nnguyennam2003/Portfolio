import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { assets } from '@/assets/assets'
import { personalProjects } from '@/app/data/content'
import Reveal from './Reveal'

export default function Work() {
    return (
        <section id="projects" className="px-5 sm:px-8 py-24 scroll-mt-16">
            <div className="max-w-5xl mx-auto">
                <div className="text-center">
                    <Reveal as="p" className="text-lg font-ovo mb-2">
                        Outside of work
                    </Reveal>
                    <Reveal as="h2" delay={0.1} className="text-5xl sm:text-6xl font-ovo">
                        Personal projects
                    </Reveal>
                </div>

                <ul className="mt-14 grid sm:grid-cols-2 gap-6">
                    {personalProjects.map((project, index) => (
                        <Reveal as="li" key={project.title} delay={index * 0.1}>
                            <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open the ${project.title} demo`}
                                className="group relative block aspect-[4/3] overflow-hidden rounded-3xl border border-gray-300 dark:border-white/15"
                            >
                                <Image
                                    src={assets[project.imageKey]}
                                    alt={`${project.title} preview`}
                                    fill
                                    sizes="(min-width: 640px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-black/45"
                                />
                                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                                    <span>
                                        <span className="block text-2xl font-ovo leading-tight">{project.title}</span>
                                        <span className="block text-sm text-white/75">{project.description}</span>
                                    </span>
                                    <span className="grid place-items-center w-11 h-11 shrink-0 rounded-full bg-white text-black transition duration-300 group-hover:bg-lime-300 group-hover:rotate-45">
                                        <ArrowUpRight className="w-5" />
                                    </span>
                                </span>
                            </a>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    )
}
