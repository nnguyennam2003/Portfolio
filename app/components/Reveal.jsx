'use client'
import { motion } from 'motion/react'

export const easeOutExpo = [0.16, 1, 0.3, 1]

// Slow fade-and-rise used across the server-rendered sections.
// Extra props (onSubmit, id, ...) are forwarded to the rendered element.
export default function Reveal({ children, delay = 0, y = 32, className = '', as = 'div', ...rest }) {
    const Component = motion[as] ?? motion.div
    return (
        <Component
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, delay, ease: easeOutExpo }}
            className={className}
            {...rest}
        >
            {children}
        </Component>
    )
}
