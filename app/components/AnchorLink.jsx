'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLenis } from 'lenis/react'

// Link to a section of the home page. On the home page it scrolls with Lenis;
// from any other page it falls back to a normal client-side navigation.
export default function AnchorLink({ href, onClick, children, ...props }) {
    const pathname = usePathname()
    const lenis = useLenis()

    const handleClick = (event) => {
        onClick?.(event)
        if (event.defaultPrevented || pathname !== '/' || !href.startsWith('/#')) return

        const target = document.querySelector(href.slice(1))
        if (!target) return

        event.preventDefault()
        if (lenis) {
            lenis.scrollTo(target, { offset: -90 })
        } else {
            target.scrollIntoView({ behavior: 'smooth' })
        }
        window.history.replaceState(null, '', href)
    }

    return (
        <Link href={href} onClick={handleClick} {...props}>
            {children}
        </Link>
    )
}
