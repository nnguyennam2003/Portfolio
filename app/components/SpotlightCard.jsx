'use client'

// Card whose background glows under the pointer (see .spotlight in globals.css).
export default function SpotlightCard({ as: Component = 'div', className = '', children, ...props }) {
    const onPointerMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
        event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }

    return (
        <Component onPointerMove={onPointerMove} className={`spotlight ${className}`} {...props}>
            {children}
        </Component>
    )
}
