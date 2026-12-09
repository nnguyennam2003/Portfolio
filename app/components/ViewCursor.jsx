'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// A lime disc that follows the pointer and shows a short verb ("View", "Read")
// over any element marked with data-cursor="...". Mouse and trackpad only.
export default function ViewCursor() {
    const [label, setLabel] = useState(null)
    const lastLabel = useRef('')
    const x = useMotionValue(-200)
    const y = useMotionValue(-200)
    const sx = useSpring(x, { stiffness: 450, damping: 40, mass: 0.5 })
    const sy = useSpring(y, { stiffness: 450, damping: 40, mass: 0.5 })

    useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) return
        const onMove = (event) => {
            x.set(event.clientX)
            y.set(event.clientY)
            const target = event.target instanceof Element ? event.target.closest('[data-cursor]') : null
            const next = target ? target.getAttribute('data-cursor') : null
            if (next) lastLabel.current = next
            setLabel(next)
        }
        const onLeave = () => setLabel(null)
        window.addEventListener('pointermove', onMove, { passive: true })
        document.documentElement.addEventListener('pointerleave', onLeave)
        return () => {
            window.removeEventListener('pointermove', onMove)
            document.documentElement.removeEventListener('pointerleave', onLeave)
        }
    }, [x, y])

    return (
        <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[80]">
            <motion.div
                initial={false}
                animate={{ scale: label ? 1 : 0, opacity: label ? 1 : 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="-translate-x-1/2 -translate-y-1/2 grid place-items-center w-24 h-24 rounded-full bg-lime text-ink text-sm font-medium"
            >
                {label ?? lastLabel.current}
            </motion.div>
        </motion.div>
    )
}
