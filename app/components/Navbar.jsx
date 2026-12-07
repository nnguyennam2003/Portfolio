'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useLenis } from 'lenis/react'
import AnchorLink from './AnchorLink'
import useActiveSection from '@/app/hooks/useActiveSection'

const navLinks = [
    { id: 'experience', label: 'Experience' },
    { id: 'case-studies', label: 'Case Studies' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
]
const sectionIds = navLinks.map(({ id }) => id)

export default function Navbar({ isDarkMode, onToggleTheme }) {
    const [isScroll, setIsScroll] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const active = useActiveSection(sectionIds)
    const lenis = useLenis()

    useEffect(() => {
        const onScroll = () => setIsScroll(window.scrollY > 40)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Freeze page scroll while the mobile menu is open.
    useEffect(() => {
        if (!lenis) return
        if (isMenuOpen) lenis.stop()
        else lenis.start()
    }, [isMenuOpen, lenis])

    const closeMenu = () => setIsMenuOpen(false)

    return (
        <>
            <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
                <nav
                    aria-label="Main"
                    className={`pointer-events-auto flex items-center gap-2 rounded-full border pl-2 pr-2 py-2 backdrop-blur-xl transition-all duration-500 ${
                        isScroll
                            ? 'bg-white/70 border-gray-300/60 shadow-lg shadow-black/5 dark:bg-darkTheme/70 dark:border-white/10'
                            : 'bg-white/40 border-white/50 dark:bg-white/5 dark:border-white/10'
                    }`}
                >
                    <ul className="hidden md:flex items-center">
                        {navLinks.map(({ id, label }) => (
                            <li key={id}>
                                <AnchorLink
                                    href={`/#${id}`}
                                    className="relative block px-4 py-1.5 text-sm font-ovo"
                                    aria-current={active === id ? 'true' : undefined}
                                >
                                    {active === id && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 rounded-full bg-black/10 dark:bg-white/15"
                                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        />
                                    )}
                                    <span className="relative">{label}</span>
                                </AnchorLink>
                            </li>
                        ))}
                    </ul>

                    <button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                        className="grid place-items-center w-9 h-9 rounded-full hover:bg-black/10 dark:hover:bg-white/15 transition cursor-pointer"
                    >
                        {isDarkMode ? <Sun className="w-5" /> : <Moon className="w-5" />}
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(true)}
                        aria-label="Open menu"
                        className="md:hidden grid place-items-center w-9 h-9 rounded-full hover:bg-black/10 dark:hover:bg-white/15 transition cursor-pointer"
                    >
                        <Menu className="w-5" />
                    </button>
                </nav>
            </header>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-[70] bg-white/92 backdrop-blur-xl dark:bg-darkTheme/95 flex flex-col justify-center px-10"
                    >
                        <button
                            type="button"
                            onClick={closeMenu}
                            aria-label="Close menu"
                            className="absolute top-6 right-6 grid place-items-center w-10 h-10 rounded-full border border-gray-400 cursor-pointer"
                        >
                            <X className="w-5" />
                        </button>
                        <ul className="flex flex-col gap-4">
                            {navLinks.map(({ id, label }, i) => (
                                <motion.li
                                    key={id}
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.05 + i * 0.06, duration: 0.4 }}
                                >
                                    <AnchorLink
                                        href={`/#${id}`}
                                        onClick={closeMenu}
                                        className="font-ovo text-4xl"
                                    >
                                        {label}
                                    </AnchorLink>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
