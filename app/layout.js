import { Outfit, Ovo } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import ThemeShell from "@/app/components/ThemeShell";
import Footer from "@/app/components/Footer";
import { siteConfig } from "@/app/data/content";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
});

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-ovo",
});

const title = `${siteConfig.name} — ${siteConfig.role}`;

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    url: "/",
  },
  twitter: {
    card: "summary",
    title,
    description: siteConfig.description,
  },
};

// Applies the saved theme before first paint to avoid a light-to-dark flash.
const themeScript = `try{if(localStorage.theme==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="transition-colors duration-500"
      data-theme=""
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${outfit.variable} ${ovo.variable} antialiased font-outfit leading-8 overflow-x-hidden !transition-colors duration-500 bg-white text-gray-900 dark:bg-darkTheme dark:text-white`}
      >
        <ThemeShell>
          {children}
          <Footer />
        </ThemeShell>
      </body>
    </html>
  );
}
