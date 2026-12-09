import Header from "@/app/components/Header";
import Marquee from "@/app/components/Marquee";
import Experience from "@/app/components/Experience";
import CaseStudies from "@/app/components/CaseStudies";
import Skills from "@/app/components/Skills";
import Work from "@/app/components/Work";
import Education from "@/app/components/Education";
import Contact from "@/app/components/Contact";
import { siteConfig } from "@/app/data/content";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Da Nang", addressCountry: "VN" },
  sameAs: Object.values(siteConfig.links),
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />
      <Marquee />
      <Experience />
      <CaseStudies />
      <Skills />
      <Work />
      <Education />
      <Contact />
    </main>
  );
}
