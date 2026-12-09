'use client'
import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useLenis } from 'lenis/react'

const timeFormat = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
})

// Live clock for Da Nang. Rendered only after mount so server and client markup match.
export function LocalTime() {
    const [time, setTime] = useState(null)

    useEffect(() => {
        const tick = () => setTime(timeFormat.format(new Date()))
        tick()
        const id = setInterval(tick, 15_000)
        return () => clearInterval(id)
    }, [])

    return (
        <span className="tabular-nums" suppressHydrationWarning>
            {time ?? '--:--'} GMT+7
        </span>
    )
}

export function BackToTop() {
    const lenis = useLenis()

    const onClick = () => {
        if (lenis) lenis.scrollTo(0, { duration: 1.6 })
        else window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <button
            type="button"
            onClick={onClick}
            className="group inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer"
        >
            Back to top
            <ArrowUp className="w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1" />
        </button>
    )
}
