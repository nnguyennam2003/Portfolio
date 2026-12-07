'use client'
import { motion } from 'motion/react'

// Small fade-and-rise animation used across the server-rendered sections.
// Extra props (onSubmit, id, ...) are forwarded to the rendered element.
export default function Reveal({ children, delay = 0, y = 20, className = '', as = 'div', ...rest }) {
    const Component = motion[as] ?? motion.div
    return (
        <Component
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay }}
            className={className}
            {...rest}
        >
            {children}
        </Component>
    )
}
