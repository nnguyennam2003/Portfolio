'use client'
import Link from 'next/link'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '@/app/data/content'
import CaseVisual from './CaseVisual'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

// Dark and light cards alternate, like spreads in a printed book.
const tones = [
    'bg-ink text-white',
    'bg-mist text-ink dark:bg-ink-2 dark:text-white',
    'bg-[#16323a] text-white',
]

function Card({ study, index, className = '' }) {
    const dark = index !== 1
    return (
        <Link
            href={`/case-studies/${study.slug}`}
            data-cursor="Read"
            className={`group relative flex flex-col overflow-hidden rounded-3xl p-5 sm:p-7 ${tones[index % tones.length]} ${className}`}
        >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
                <span className={dark ? 'text-white/50' : 'text-gray-500 dark:text-white/50'}>
                    Case {String(index + 1).padStart(2, '0')}
                </span>
                <span className="rounded-full bg-lime px-3 py-1 normal-case tracking-normal text-ink">{study.kicker}</span>
            </div>

            <div className="relative mt-6 flex-1 min-h-[220px] overflow-hidden rounded-2xl">
                <div className="h-full transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]">
                    <CaseVisual type={study.visual} />
                </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                    <h3 className="text-2xl sm:text-3xl font-display leading-tight">{study.title}</h3>
                    <p className={`mt-2 max-w-md text-sm ${dark ? 'text-white/60' : 'text-gray-600 dark:text-white/60'}`}>
                        {study.blurb}
                    </p>
                </div>
                <span
                    className={`grid h-12 w-12 place-items-center rounded-full border transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-ink ${
                        dark ? 'border-white/25' : 'border-gray-300 dark:border-white/25'
                    }`}
                >
                    <ArrowUpRight className="w-5" />
                </span>
            </div>
        </Link>
    )
}

// On large screens the section pins and the cards slide sideways as you
// scroll down; on smaller screens it is a plain vertical stack.
export default function CaseStudies() {
    const sectionRef = useRef(null)
    const trackRef = useRef(null)
    const [distance, setDistance] = useState(0)
    const [isWide, setIsWide] = useState(false)
    const [current, setCurrent] = useState(1)

    useIsoLayoutEffect(() => {
        const media = window.matchMedia('(min-width: 1024px)')
        const update = () => setIsWide(media.matches)
        update()
        media.addEventListener('change', update)
        return () => media.removeEventListener('change', update)
    }, [])

    // The pinned section is as tall as the sideways distance the track travels.
    useIsoLayoutEffect(() => {
        const track = trackRef.current
        if (!isWide || !track) return
        const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(track)
        window.addEventListener('resize', measure)
        return () => {
            observer.disconnect()
            window.removeEventListener('resize', measure)
        }
    }, [isWide])

    // Progress is read from the section's live position rather than cached
    // offsets, because the section's height changes once the track is measured.
    const distanceRef = useRef(0)
    distanceRef.current = distance
    const { scrollY } = useScroll()
    const progressValue = useTransform(scrollY, () => {
        const section = sectionRef.current
        if (!section) return 0
        const rect = section.getBoundingClientRect()
        const range = rect.height - window.innerHeight
        return range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0
    })
    const x = useTransform(progressValue, (p) => -p * distanceRef.current)
    const progress = useSpring(progressValue, { stiffness: 140, damping: 30, mass: 0.3 })

    useMotionValueEvent(progressValue, 'change', (p) => {
        setCurrent(Math.min(caseStudies.length, Math.max(1, Math.round(p * (caseStudies.length - 1)) + 1)))
    })

    if (!isWide) {
        return (
            <section id="case-studies" className="px-5 sm:px-8 py-28 sm:py-40 scroll-mt-16">
                <div className="max-w-7xl mx-auto">
                    <SectionHeading
                        eyebrow="Problems I solved"
                        title="Selected"
                        muted="case studies."
                        intro="Three hard problems from TRIPTECH, in depth."
                    />
                    <ul className="mt-14 flex flex-col gap-5">
                        {caseStudies.map((study, index) => (
                            <Reveal as="li" key={study.slug} className="min-h-[520px] flex">
                                <Card study={study} index={index} className="flex-1" />
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>
        )
    }

    return (
        <section
            id="case-studies"
            ref={sectionRef}
            style={{ height: `calc(100vh + ${distance}px)` }}
            className="relative scroll-mt-0"
        >
            <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
                <motion.div ref={trackRef} style={{ x }} className="flex w-max items-stretch gap-6 pl-8 pr-[8vw] will-change-transform">
                    <div className="flex w-[34vw] max-w-[520px] shrink-0 flex-col justify-between py-4 pr-10">
                        <SectionHeading
                            eyebrow="Problems I solved"
                            title="Selected"
                            muted="case studies."
                            className="!grid-cols-1"
                        />
                        <div>
                            <p className="max-w-xs text-gray-600 dark:text-white/60">
                                Three hard problems from TRIPTECH, in depth. Keep scrolling to move through them.
                            </p>
                            <div className="mt-8 flex items-center gap-4 text-sm tabular-nums">
                                <span>{String(current).padStart(2, '0')}</span>
                                <span className="relative h-px w-40 bg-gray-200 dark:bg-white/15">
                                    <motion.span
                                        style={{ scaleX: progress }}
                                        className="absolute inset-0 origin-left bg-ink dark:bg-lime"
                                    />
                                </span>
                                <span className="text-gray-400 dark:text-white/40">
                                    {String(caseStudies.length).padStart(2, '0')}
                                </span>
                            </div>
                        </div>
                    </div>

                    {caseStudies.map((study, index) => (
                        <Card
                            key={study.slug}
                            study={study}
                            index={index}
                            className="h-[78vh] max-h-[760px] w-[58vw] max-w-[880px] shrink-0"
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
