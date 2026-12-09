// Decorative, CSS-only illustrations for the case study cards (hidden from assistive tech).

const panel =
    'relative h-full min-h-[220px] rounded-2xl border border-gray-200 bg-white p-6 text-ink overflow-hidden dark:text-white flex flex-col justify-center dark:bg-white/5 dark:border-white/15'

const caption = 'text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400'

function Stream() {
    const lanes = ['HTTP response', 'WebSocket event', 'Event buffer']
    return (
        <div className={`${panel} gap-6`}>
            {lanes.map((lane, i) => (
                <div key={lane}>
                    <p className={caption}>{lane}</p>
                    <div className="relative h-px mt-3 bg-gray-300 dark:bg-white/20">
                        <span
                            className={`absolute -top-[5px] w-2.5 h-2.5 rounded-full ${
                                i === 1 ? 'bg-lime' : 'bg-ink'
                            }`}
                            style={{ animation: `slide-x 3.8s ${i * 0.9}s ease-in-out infinite` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}

function Pricing() {
    const rows = [
        ['Subtotal', '12,000'],
        ['− Discount', '1,000'],
        ['+ VAT 8%', '880'],
    ]
    return (
        <div className={`${panel} gap-3 font-mono text-sm`}>
            {rows.map(([label, value], i) => (
                <div
                    key={label}
                    className="flex justify-between"
                    style={{ animation: `blink 3.2s ${i * 0.5}s ease-in-out infinite` }}
                >
                    <span>{label}</span>
                    <span>{value}</span>
                </div>
            ))}
            <div className="mt-1 pt-3 border-t border-dashed border-gray-400 flex justify-between font-semibold text-base">
                <span>Total</span>
                <span className="text-ink dark:text-lime">11,880</span>
            </div>
            <p className={`${caption} mt-2`}>Illustrative example</p>
        </div>
    )
}

function Poster() {
    const steps = ['Queued', 'Processing', 'Done']
    return (
        <div className={`${panel} gap-5`}>
            <div className="flex items-center gap-4">
                <div className="w-20 aspect-[4/5] rounded-lg bg-ink dark:bg-lime shrink-0" />
                <div className="flex-1">
                    <ul className="flex flex-wrap gap-2">
                        {steps.map((step, i) => (
                            <li
                                key={step}
                                className={`text-[11px] px-2.5 py-1 rounded-full border ${
                                    i === 1
                                        ? 'border-ink text-ink dark:border-lime dark:text-lime'
                                        : 'border-gray-400'
                                }`}
                            >
                                {step}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 h-2 rounded-full bg-gray-200 dark:bg-white/15 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-ink dark:bg-lime"
                            style={{ animation: 'fill-bar 4.5s ease-in-out infinite' }}
                        />
                    </div>
                </div>
            </div>
            <p className={caption}>Progress capped at 90% until the job succeeds</p>
        </div>
    )
}

const visuals = { stream: Stream, pricing: Pricing, poster: Poster }

export default function CaseVisual({ type }) {
    const Visual = visuals[type]
    if (!Visual) return null
    return (
        <div aria-hidden="true" className="h-full">
            <Visual />
        </div>
    )
}
