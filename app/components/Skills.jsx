import { skillGroups } from '@/app/data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TechIcon from './TechIcon'

// The stack I reach for first; it gets the large dark tile of the bento grid.
const core = ['React', 'TypeScript', 'Tailwind CSS', 'WebSocket', 'Core Web Vitals']

// Column span of each group tile on a 4-column grid, in skillGroups order.
// Rows: core(2×2) + 1 + 1 / core + 2 / 1 + 1 + 2 / 4.
const spans = ['', '', 'lg:col-span-2', '', '', 'lg:col-span-2', 'md:col-span-2 lg:col-span-4']

export default function Skills() {
    return (
        <section id="skills" className="px-5 sm:px-8 py-28 sm:py-40 scroll-mt-16">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    eyebrow="What I work with"
                    title="Skills"
                    muted="and tools."
                    intro="A core I use every day, and the wider toolbox around it."
                />

                <ul className="mt-16 sm:mt-24 grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(230px,auto)]">
                    <Reveal
                        as="li"
                        className="grain relative isolate overflow-hidden flex flex-col rounded-3xl bg-ink p-7 sm:p-9 text-white md:col-span-2 lg:row-span-2"
                    >
                        <div
                            aria-hidden="true"
                            className="absolute -right-1/3 -top-1/3 -z-10 h-[120%] w-[120%] rounded-full bg-[radial-gradient(closest-side,#24505a_0%,transparent_100%)] opacity-80"
                        />
                        <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-white/50">
                            <span>Core stack</span>
                            <span>Daily</span>
                        </div>
                        <ul className="mt-auto pt-12">
                            {core.map((item, i) => (
                                <li
                                    key={item}
                                    className="group flex items-center justify-between gap-4 border-t border-white/10 py-3.5"
                                >
                                    <span className="flex items-center gap-4 text-3xl sm:text-4xl font-display transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
                                        <TechIcon name={item} size={30} className="rounded-md bg-white p-1" />
                                        {item}
                                    </span>
                                    <span className="text-xs tabular-nums text-white/40">{String(i + 1).padStart(2, '0')}</span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    {skillGroups.map((group, i) => (
                        <Reveal
                            as="li"
                            key={group.title}
                            delay={0.05 + (i % 3) * 0.08}
                            className={`group flex flex-col rounded-3xl bg-mist p-6 sm:p-7 transition-colors duration-500 hover:bg-[#ececea] dark:bg-white/5 dark:hover:bg-white/[0.08] ${spans[i] ?? ''}`}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <h3 className="text-xl font-display leading-tight">{group.title}</h3>
                                <span className="text-xs tabular-nums text-gray-400 dark:text-white/40">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                            </div>
                            <ul className="mt-auto flex flex-wrap gap-2 pt-10">
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm ${
                                            core.includes(item)
                                                ? 'bg-ink text-white dark:bg-lime dark:text-ink'
                                                : 'bg-white text-gray-700 dark:bg-white/10 dark:text-white/80'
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
