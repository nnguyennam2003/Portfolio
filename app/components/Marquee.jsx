import TechIcon from './TechIcon'

const stack = [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Svelte',
    'Vue.js',
    'Redux',
    'React Hook Form',
    'Zod',
    'Vite',
    'Lighthouse',
    'Search Console',
    'GitHub',
]

// Endless strip of the tools I use. The list is rendered twice and the track
// slides by half its width, so the loop has no visible seam.
export default function Marquee() {
    return (
        <section aria-label="Tools I work with" className="border-b border-gray-200 py-10 overflow-hidden dark:border-white/10">
            <div className="group flex w-max animate-marquee hover:[animation-play-state:paused]">
                {[0, 1].map((copy) => (
                    <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined} className="flex shrink-0 items-center">
                        {stack.map((name) => (
                            <li
                                key={name}
                                className="flex items-center gap-3 px-8 text-2xl font-display text-gray-400 grayscale opacity-80 transition duration-500 hover:grayscale-0 hover:opacity-100 hover:text-ink dark:text-white/40 dark:hover:text-white"
                            >
                                <TechIcon name={name} size={24} />
                                {name}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </section>
    )
}
