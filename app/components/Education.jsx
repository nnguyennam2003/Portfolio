import { community, education } from '@/app/data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const label = 'text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-white/50'
const row =
    'group grid gap-x-8 gap-y-2 border-b border-gray-200 py-7 transition-colors duration-500 hover:border-ink dark:border-white/10 dark:hover:border-white/50'

// A plain two-part ledger: where I studied, then what I do outside work.
export default function Education() {
    return (
        <section id="education" className="px-5 sm:px-8 py-28 sm:py-40 scroll-mt-16">
            <div className="max-w-7xl mx-auto">
                <SectionHeading eyebrow="Background" title="Education" muted="& community." />

                <div className="mt-16 sm:mt-24 grid gap-16 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <Reveal as="p" className={label}>
                            Education
                        </Reveal>
                        <ul className="mt-4 border-t border-gray-200 dark:border-white/10">
                            {education.map((item, i) => (
                                <Reveal as="li" key={item.title} delay={i * 0.08} className={`${row} sm:grid-cols-[1fr_auto]`}>
                                    <div className="transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
                                        <p className="text-2xl sm:text-3xl font-display">{item.title}</p>
                                        <p className="mt-1 text-gray-600 dark:text-white/60">{item.detail}</p>
                                    </div>
                                    <p className="text-sm tabular-nums text-gray-500 sm:pt-2 dark:text-white/50">{item.period}</p>
                                </Reveal>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <Reveal as="p" className={label}>
                            Community
                        </Reveal>
                        <ul className="mt-4 border-t border-gray-200 dark:border-white/10">
                            {community.map((item, i) => (
                                <Reveal as="li" key={item.title} delay={i * 0.08} className={row}>
                                    <div className="transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
                                        <p className="text-2xl sm:text-3xl font-display">{item.title}</p>
                                        <p className="mt-2 max-w-xl text-gray-600 leading-7 dark:text-white/60">{item.detail}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
