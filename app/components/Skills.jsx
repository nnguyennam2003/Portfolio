import { skillGroups } from '@/app/data/content'
import Reveal from './Reveal'
import TechIcon from './TechIcon'

// The stack I reach for first; shown large, then every group below as a scannable card.
const core = ['React', 'TypeScript', 'Tailwind CSS', 'WebSocket', 'Core Web Vitals']

export default function Skills() {
    return (
        <section id="skills" className="px-5 sm:px-8 py-24 scroll-mt-16">
            <div className="max-w-5xl mx-auto">
                <div className="text-center">
                    <Reveal as="p" className="text-lg font-ovo mb-2">
                        What I work with
                    </Reveal>
                    <Reveal as="h2" delay={0.1} className="text-5xl sm:text-6xl font-ovo">
                        Skills
                    </Reveal>
                </div>

                <Reveal delay={0.2} className="mt-12">
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 text-center">
                        Core stack
                    </p>
                    <ul className="mt-5 flex flex-wrap justify-center gap-3 sm:gap-4">
                        {core.map((item) => (
                            <li
                                key={item}
                                className="flex items-center gap-3 rounded-full bg-black px-7 py-3 font-ovo text-xl text-white sm:text-2xl dark:bg-fuchsia-300 dark:text-darkTheme"
                            >
                                <TechIcon name={item} size={26} className="rounded-sm bg-white p-0.5" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <ul className="mt-16 grid gap-5 md:grid-cols-2">
                    {skillGroups.map((group, i) => (
                        <Reveal
                            as="li"
                            key={group.title}
                            delay={(i % 2) * 0.1}
                            className="rounded-3xl border border-gray-300 bg-white/60 p-6 backdrop-blur dark:border-white/15 dark:bg-white/5"
                        >
                            <h3 className="flex items-center gap-3 font-semibold">
                                <span className="font-ovo text-sm text-fuchsia-700 dark:text-fuchsia-300">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                {group.title}
                            </h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm ${
                                            core.includes(item)
                                                ? 'border-fuchsia-600 text-fuchsia-700 dark:border-fuchsia-300 dark:text-fuchsia-300'
                                                : 'border-gray-300 text-gray-700 dark:border-white/20 dark:text-gray-200'
                                        }`}
                                    >
                                        <TechIcon name={item} size={16} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    )
}
