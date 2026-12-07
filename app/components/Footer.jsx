import { Mail } from 'lucide-react'
import { siteConfig } from '@/app/data/content'

export default function Footer() {
    return (
        <footer className="mt-10 overflow-hidden">
            <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-300 pt-8 dark:border-white/15">
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:underline">
                    <Mail className="w-5" /> {siteConfig.email}
                </a>
                <ul className="flex items-center gap-8">
                    <li>
                        <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            GitHub
                        </a>
                    </li>
                    <li>
                        <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            LinkedIn
                        </a>
                    </li>
                </ul>
            </div>

            <p
                aria-hidden="true"
                className="text-outline select-none text-center font-ovo font-bold leading-[0.8] text-[22vw] sm:text-[18vw] mt-8 mb-2 text-gray-300 dark:text-white/20"
            >
                MINH NAM
            </p>

            <p className="relative text-center text-sm text-gray-600 py-5 dark:text-gray-300">
                &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved
            </p>
        </footer>
    )
}
