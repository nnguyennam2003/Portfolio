'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useReducedMotion } from 'motion/react'
import { ReactLenis, useLenis } from 'lenis/react'

// After a route change, either jump to the hash target or back to the top.
function RouteSync() {
    const lenis = useLenis()
    const pathname = usePathname()

    useEffect(() => {
        if (!lenis) return
        const hash = window.location.hash
        if (hash) {
            // Wait a frame so the target section exists after navigation.
            const id = requestAnimationFrame(() => lenis.scrollTo(hash, { offset: -90, immediate: true }))
            return () => cancelAnimationFrame(id)
        }
        lenis.scrollTo(0, { immediate: true })
    }, [pathname, lenis])

    return null
}

export default function SmoothScroll({ children }) {
    const reduceMotion = useReducedMotion()

    return (
        <ReactLenis
            root
            options={{
                lerp: 0.09,
                smoothWheel: !reduceMotion,
                duration: reduceMotion ? 0 : undefined,
            }}
        >
            <RouteSync />
            {children}
        </ReactLenis>
    )
}
