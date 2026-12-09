import { siteConfig } from '@/app/data/content'
import { BackToTop, LocalTime } from './FooterMeta'

const links = [
    { label: 'GitHub', href: siteConfig.links.github },
    { label: 'LinkedIn', href: siteConfig.links.linkedin },
    { label: 'Email', href: `mailto:${siteConfig.email}` },
]

// Always dark, so on the home page it continues the Contact block without a seam.
export default function Footer() {
    return (
        <footer className="grain relative isolate -mt-px overflow-hidden bg-ink text-white px-5 sm:px-8 pt-16">
            <div className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-3 border-t border-white/10 pt-10 text-sm">
                <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-white/40">Local time</p>
                    <p className="mt-3 text-white/80">
                        Da Nang, <LocalTime />
                    </p>
                </div>
                <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-white/40">Social</p>
                    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                        {links.map(({ label, href }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="text-white/80 hover:text-white transition-colors"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="sm:justify-self-end">
                    <BackToTop />
                </div>
            </div>

            <p
                aria-hidden="true"
                className="select-none whitespace-nowrap text-center font-display leading-[0.78] text-[21vw] mt-16 -mb-[0.12em] bg-gradient-to-b from-white/20 to-white/0 bg-clip-text text-transparent"
            >
                Minh Nam
            </p>

            <div className="relative max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-2 border-t border-white/10 py-6 text-xs text-white/40">
                <p>
                    &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
                </p>
                <p>Built with Next.js, Tailwind CSS and Motion.</p>
            </div>
        </footer>
    )
}
