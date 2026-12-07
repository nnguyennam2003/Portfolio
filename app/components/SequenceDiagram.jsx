// Sequence diagram for the WebSocket job-tracking case study.
// Colors use currentColor / Tailwind utilities so it follows the light and dark themes.

const cx = 150 // client lifeline
const sx = 400 // server lifeline
const wx = 650 // websocket lifeline

const Head = ({ x, label }) => (
    <g>
        <rect x={x - 85} y="52" width="170" height="40" rx="8" className="fill-none stroke-gray-400" strokeWidth="1.25" />
        <text x={x} y="77" textAnchor="middle" fontWeight="600" fill="currentColor">
            {label}
        </text>
    </g>
)

const Life = ({ x }) => (
    <line x1={x} y1="92" x2={x} y2="440" className="stroke-gray-300 dark:stroke-gray-600" strokeWidth="1.25" strokeDasharray="4 4" />
)

export default function SequenceDiagram() {
    return (
        <figure className="my-10">
            <div className="overflow-x-auto border border-gray-400 rounded-xl p-4">
                <svg
                    viewBox="0 0 760 464"
                    role="img"
                    aria-labelledby="seq-title"
                    className="min-w-[640px] w-full h-auto text-gray-800 dark:text-white"
                    fontSize="13"
                >
                    <title id="seq-title">
                        Sequence diagram: the client subscribes to events before triggering the job, so an early SUCCESS
                        event is buffered and matched when the action id arrives.
                    </title>
                    <defs>
                        <marker id="seq-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M0 0L10 5L0 10z" fill="currentColor" />
                        </marker>
                    </defs>

                    <text x="24" y="30" fontSize="15" fontWeight="600" fill="currentColor">
                        Subscribe before you trigger, so no event is lost
                    </text>

                    <Life x={cx} />
                    <Life x={sx} />
                    <Life x={wx} />
                    <Head x={cx} label="Editor (client)" />
                    <Head x={sx} label="Server (HTTP)" />
                    <Head x={wx} label="WebSocket" />

                    <g fill="none" stroke="currentColor" strokeWidth="1.25">
                        <path d={`M${cx} 130H${wx - 4}`} markerEnd="url(#seq-arrow)" />
                        <path d={`M${cx} 180H${sx - 4}`} markerEnd="url(#seq-arrow)" />
                        <path d={`M${wx} 230H${cx + 4}`} markerEnd="url(#seq-arrow)" />
                        <path d={`M${sx} 290H${cx + 4}`} markerEnd="url(#seq-arrow)" />
                        <path d={`M${cx} 400H${sx - 4}`} strokeDasharray="5 4" markerEnd="url(#seq-arrow)" />
                    </g>

                    <text x="412" y="122" fill="currentColor">1. Subscribe to events first</text>
                    <text x="162" y="172" fill="currentColor">2. Call trigger()</text>
                    <text x="412" y="222" fill="currentColor">3. SUCCESS arrives early</text>
                    <text x="412" y="250" fontSize="11.5" className="fill-gray-600 dark:fill-gray-300">
                        no action_id yet: buffer it by id
                    </text>
                    <text x="162" y="282" fill="currentColor">4. Server returns action_id</text>

                    <rect x={cx - 85} y="316" width="170" height="40" rx="8" className="fill-fuchsia-100 stroke-fuchsia-600 dark:fill-darkButton" strokeWidth="2" />
                    <text x={cx} y="340" textAnchor="middle" fontWeight="600" fill="currentColor">
                        5. Match the buffer
                    </text>
                    <text x="252" y="340" fontSize="11.5" className="fill-gray-600 dark:fill-gray-300">
                        resolve the wait
                    </text>

                    <text x="162" y="392" fontSize="11.5" className="fill-gray-600 dark:fill-gray-300">
                        6. On timeout: GET job status
                    </text>
                </svg>
            </div>
            <figcaption className="mt-3 text-sm text-center text-gray-600 dark:text-gray-300">
                A completion event can arrive before the client knows the job id. Because the handler is already
                registered, the event is buffered instead of lost; if the socket stays silent, step 6 reads the status
                over REST.
            </figcaption>
        </figure>
    )
}
