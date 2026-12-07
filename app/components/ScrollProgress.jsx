'use client'
import { motion, useScroll, useSpring } from 'motion/react'

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 inset-x-0 h-[3px] origin-left z-[60] bg-fuchsia-600 dark:bg-fuchsia-300"
        />
    )
}
