'use client'
import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Toaster } from 'react-hot-toast'
import Navbar from './Navbar'
import SmoothScroll from './SmoothScroll'
import ScrollProgress from './ScrollProgress'
import ViewCursor from './ViewCursor'

// Owns the light/dark theme plus the global chrome (smooth scroll, progress bar,
// background, navbar). The initial theme is applied before paint by the inline
// script in layout.js, so here we only read it back and handle toggling.
export default function ThemeShell({ children }) {
    const [isDarkMode, setIsDarkMode] = useState(false)

    useEffect(() => {
        setIsDarkMode(document.documentElement.getAttribute('data-theme') === 'dark')
    }, [])

    const toggleTheme = useCallback(() => {
        setIsDarkMode((prev) => {
            const next = !prev
            document.documentElement.setAttribute('data-theme', next ? 'dark' : '')
            try {
                localStorage.theme = next ? 'dark' : ''
            } catch {
                // Storage can be blocked (private mode); the theme still applies for this visit.
            }
            return next
        })
    }, [])

    return (
        <MotionConfig reducedMotion="user">
            <SmoothScroll>
                <ScrollProgress />
                <ViewCursor />
                <Navbar isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />
                {children}
                <Toaster position="bottom-center" />
            </SmoothScroll>
        </MotionConfig>
    )
}
