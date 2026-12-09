'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { useLenis } from 'lenis/react'
import AnchorLink from './AnchorLink'
import useActiveSection from '@/app/hooks/useActiveSection'
import { siteConfig } from '@/app/data/content'

const navLinks = [
    { id: 'experience', label: 'Experience' },
    { id: 'case-studies', label: 'Case Studies' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
]
const sectionIds = navLinks.map(({ id }) => id)
const ease = [0.76, 0, 0.24, 1]

export default function Navbar({ isDarkMode, onToggleTheme }) {
    const [isScroll, setIsScroll] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const active = useActiveSection(sectionIds)
    const lenis = useLenis()

    useEffect(() => {
        const onScroll = () => setIsScroll(window.scrollY > 120)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Freeze page scroll while the menu is open.
    useEffect(() => {
        if (!lenis) return
        if (isMenuOpen) lenis.stop()
        else lenis.start()
    }, [isMenuOpen, lenis])

    useEffect(() => {
        if (!isMenuOpen) return
        const onKey = (event) => event.key === 'Escape' && setIsMenuOpen(false)
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isMenuOpen])

    const closeMenu = () => setIsMenuOpen(false)

    return (
        <>
            {/* White text with difference blending: reads on both light and dark sections. */}
            <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
                <nav
                    aria-label="Main"
                    className="mx-auto grid grid-cols-[1fr_auto_1fr] items-center gap-6 px-5 sm:px-8 h-20 text-sm"
                >
                    <ul
                        className={`col-start-2 hidden md:flex items-center gap-7 transition-all duration-700 ease-out-expo ${
                            isScroll ? 'opacity-0 -translate-y-2 pointer-events-none' : 'opacity-100'
                        }`}
                    >
                        {navLinks.slice(0, -1).map(({ id, label }) => (
                            <li key={id}>
                                <AnchorLink
                                    href={`/#${id}`}
                                    aria-current={active === id ? 'true' : undefined}
                                    className={`transition-opacity duration-300 hover:opacity-100 ${
                                        active === id ? 'opacity-100' : 'opacity-60'
                                    }`}
                                >
                                    {label}
                                </AnchorLink>
                            </li>
                        ))}
                    </ul>

                    <div className="col-start-3 justify-self-end flex items-center gap-5">
                        <button
                            type="button"
                            onClick={onToggleTheme}
                            aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                            className="grid place-items-center w-8 h-8 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                        >
                            {isDarkMode ? <Sun className="w-4" /> : <Moon className="w-4" />}
                        </button>
                        <AnchorLink href="/#contact" className="hidden sm:flex items-center gap-2">
                            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-white" />
                            Contact
                        </AnchorLink>
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={isMenuOpen}
                            className={`cursor-pointer ${isScroll ? '' : 'md:hidden'}`}
                        >
                            Menu
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        key="menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menu"
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ clipPath: 'inset(0 0 0% 0)' }}
                        exit={{ clipPath: 'inset(0 0 100% 0)' }}
                        transition={{ duration: 0.8, ease }}
                        className="fixed inset-0 z-[70] bg-ink text-white flex flex-col px-5 sm:px-8"
                    >
                        <div className="flex items-center justify-between h-20 text-sm">
                            <span className="font-display text-lg tracking-tight">
                                {siteConfig.shortName}
                                <span className="text-white/50">©</span>
                            </span>
                            <button type="button" onClick={closeMenu} className="cursor-pointer">
                                Close
                            </button>
                        </div>
                        <ul className="mt-auto mb-16 flex flex-col">
                            {navLinks.map(({ id, label }, i) => (
                                <li key={id} className="overflow-hidden border-t border-white/10 last:border-b">
                                    <motion.div
                                        initial={{ y: '100%' }}
                                        animate={{ y: 0 }}
                                        exit={{ y: '100%' }}
                                        transition={{ duration: 0.9, delay: 0.25 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        <AnchorLink
                                            href={`/#${id}`}
                                            onClick={closeMenu}
                                            className="group flex items-baseline justify-between py-3 font-display text-5xl sm:text-7xl"
                                        >
                                            <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                                                {label}
                                            </span>
                                            <span className="text-sm text-white/40 tabular-nums">
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                        </AnchorLink>
                                    </motion.div>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
