'use client'
import { useLenis } from 'lenis/react'
import useActiveSection from '@/app/hooks/useActiveSection'

// Sticky "on this page" list for case study pages (desktop only).
export default function CaseToc({ items }) {
    const lenis = useLenis()
    const active = useActiveSection(items.map(({ id }) => id))

    const go = (event, id) => {
        const target = document.getElementById(id)
        if (!target) return
        event.preventDefault()
        if (lenis) lenis.scrollTo(target, { offset: -100 })
        else target.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav aria-label="On this page" className="hidden lg:block sticky top-28 self-start">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-4">On this page</p>
            <ul className="flex flex-col border-l border-gray-300 dark:border-white/15">
                {items.map(({ id, label }) => {
                    const isActive = active === id
                    return (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                onClick={(event) => go(event, id)}
                                aria-current={isActive ? 'true' : undefined}
                                className={`block -ml-px border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                                    isActive
                                        ? 'border-fuchsia-600 text-fuchsia-700 font-semibold dark:border-fuchsia-300 dark:text-fuchsia-300'
                                        : 'border-transparent text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white'
                                }`}
                            >
                                {label}
                            </a>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}
