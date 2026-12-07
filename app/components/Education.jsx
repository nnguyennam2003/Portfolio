import { GraduationCap, Sparkles } from 'lucide-react'
import { community, education } from '@/app/data/content'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

const card =
    'rounded-2xl border border-gray-300 bg-white/60 backdrop-blur p-5 dark:bg-white/5 dark:border-white/15'

export default function Education() {
    return (
        <section id="education" className="px-5 sm:px-8 py-24 scroll-mt-16">
            <div className="max-w-5xl mx-auto">
                <div className="text-center">
                    <Reveal as="p" className="text-lg font-ovo mb-2">
                        Background
                    </Reveal>
                    <Reveal as="h2" delay={0.1} className="text-5xl sm:text-6xl font-ovo">
                        Education & community
                    </Reveal>
                </div>

                <div className="mt-14 grid md:grid-cols-2 gap-8">
                    <Reveal>
                        <h3 className="flex items-center gap-2 text-xl font-semibold mb-4">
                            <GraduationCap className="w-5" /> Education
                        </h3>
                        <ul className="flex flex-col gap-4">
                            {education.map((item) => (
                                <SpotlightCard as="li" key={item.title} className={card}>
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">{item.detail}</p>
                                    <p className="mt-2 inline-block text-xs px-3 py-1 rounded-full border border-gray-400">
                                        {item.period}
                                    </p>
                                </SpotlightCard>
                            ))}
                        </ul>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <h3 className="flex items-center gap-2 text-xl font-semibold mb-4">
                            <Sparkles className="w-5" /> Community
                        </h3>
                        <ul className="flex flex-col gap-4">
                            {community.map((item) => (
                                <SpotlightCard as="li" key={item.title} className={card}>
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                        {item.detail}
                                    </p>
                                </SpotlightCard>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
