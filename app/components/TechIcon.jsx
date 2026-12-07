// Brand icons from thesvg.org, stored in /public/icons. Names without an icon render nothing.
const icons = {
    React: 'react',
    'React 18': 'react',
    TypeScript: 'typescript',
    'JavaScript (ES6+)': 'javascript',
    HTML5: 'html5',
    CSS3: 'css3',
    Svelte: 'svelte',
    SvelteKit: 'svelte',
    'Vue.js': 'vue',
    'Tailwind CSS': 'tailwind-css',
    Redux: 'redux',
    'React Hook Form': 'react-hook-form',
    Zod: 'zod',
    Vite: 'vite',
    Git: 'git',
    GitHub: 'github',
    GitLab: 'gitlab',
    Lighthouse: 'lighthouse',
    'PageSpeed Insights': 'pagespeed-insights',
    'Search Console': 'google-search-console',
}

// GitHub's mark is near-black, so it is inverted on the dark theme.
const invertOnDark = new Set(['github'])

export default function TechIcon({ name, size = 16, className = '' }) {
    const file = icons[name]
    if (!file) return null

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={`/icons/${file}.svg`}
            alt=""
            aria-hidden="true"
            width={size}
            height={size}
            loading="lazy"
            className={`shrink-0 ${invertOnDark.has(file) ? 'dark:invert' : ''} ${className}`}
            style={{ width: size, height: size }}
        />
    )
}
