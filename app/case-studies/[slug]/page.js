import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CaseToc from "@/app/components/CaseToc";
import Reveal from "@/app/components/Reveal";
import SequenceDiagram from "@/app/components/SequenceDiagram";
import SpotlightCard from "@/app/components/SpotlightCard";
import { caseStudies, getCaseStudy, siteConfig } from "@/app/data/content";

const diagrams = {
  "websocket-sequence": SequenceDiagram,
};

const tocItems = [
  { id: "context", label: "Context" },
  { id: "problem", label: "The problem" },
  { id: "solution", label: "How I solved it" },
  { id: "outcome", label: "Outcome" },
];

const card =
  "rounded-2xl border border-gray-300 bg-white/60 backdrop-blur p-6 dark:bg-white/5 dark:border-white/15";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      type: "article",
      title: study.title,
      description: study.summary,
      url: `/case-studies/${study.slug}`,
    },
  };
}

const Heading = ({ children }) => (
  <Reveal as="h2" className="text-3xl sm:text-4xl font-ovo mb-6">
    {children}
  </Reveal>
);

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const Diagram = study.diagram ? diagrams[study.diagram] : null;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: `${siteConfig.url}/case-studies/${study.slug}`,
  };

  return (
    <main className="px-5 sm:px-8 pt-32 pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="max-w-5xl mx-auto">
        <Link
          href="/#case-studies"
          className="inline-flex items-center gap-2 text-sm hover:underline"
        >
          <ArrowLeft className="w-4" /> All case studies
        </Link>

        <header className="mt-8 max-w-3xl">
          <Reveal className="flex items-center gap-3">
            <span className="text-outline text-5xl font-ovo leading-none text-gray-400">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-xs px-3 py-1 rounded-full border border-fuchsia-600 text-fuchsia-700 dark:border-fuchsia-300 dark:text-fuchsia-300">
              {study.kicker}
            </span>
          </Reveal>
          <Reveal as="h1" delay={0.1} className="mt-5 text-4xl sm:text-6xl font-ovo leading-[1.1]">
            {study.title}
          </Reveal>
          <Reveal as="ul" delay={0.2} className="flex flex-wrap gap-2 mt-6">
            {study.tags.map((tag) => (
              <li key={tag} className="text-xs px-3 py-1 rounded-full bg-black/5 leading-5 dark:bg-white/10">
                {tag}
              </li>
            ))}
          </Reveal>
          <Reveal delay={0.3} className={`${card} mt-8 border-l-4 !border-l-fuchsia-600`}>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">My role</p>
            <p className="mt-2 text-gray-700 dark:text-gray-200">{study.role}</p>
          </Reveal>
        </header>

        <div className="mt-16 grid lg:grid-cols-[180px_minmax(0,1fr)] gap-12">
          <CaseToc items={tocItems} />

          <article className="min-w-0 flex flex-col gap-20">
            <section id="context" className="scroll-mt-28">
              <Heading>Context</Heading>
              <div className="grid md:grid-cols-2 gap-5">
                <Reveal className={card}>
                  <h3 className="font-semibold mb-2">The setting</h3>
                  <p className="text-gray-700 dark:text-gray-200 leading-7">{study.context}</p>
                </Reveal>
                <Reveal delay={0.1} className={card}>
                  <h3 className="font-semibold mb-2">Constraints</h3>
                  <p className="text-gray-700 dark:text-gray-200 leading-7">{study.constraints}</p>
                </Reveal>
              </div>
            </section>

            <section id="problem" className="scroll-mt-28">
              <Heading>The problem</Heading>
              <ul className="grid gap-4">
                {study.problem.map((item, i) => (
                  <Reveal as="li" key={item} delay={i * 0.08} className={`${card} flex gap-4`}>
                    <span className="grid place-items-center w-8 h-8 shrink-0 rounded-full bg-fuchsia-600 text-white text-sm">
                      {i + 1}
                    </span>
                    <span className="leading-7">{item}</span>
                  </Reveal>
                ))}
              </ul>
            </section>

            <section id="solution" className="scroll-mt-28">
              <Heading>How I solved it</Heading>
              <ol className="relative flex flex-col gap-6 pl-12">
                <span
                  aria-hidden="true"
                  className="absolute left-[15px] top-2 bottom-2 w-px bg-fuchsia-600 dark:bg-fuchsia-300"
                />
                {study.solution.map((step, i) => (
                  <Reveal as="li" key={step.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-12 top-4 grid place-items-center w-8 h-8 rounded-full border-2 border-fuchsia-600 bg-white text-sm font-semibold dark:bg-darkTheme"
                    >
                      {i + 1}
                    </span>
                    <SpotlightCard className={card}>
                      <h3 className="font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{step.body}</p>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </ol>
              {Diagram && <Diagram />}
            </section>

            <section id="outcome" className="scroll-mt-28">
              <Heading>Outcome</Heading>
              <Reveal className="rounded-3xl p-px bg-fuchsia-600 dark:bg-fuchsia-300">
                <div className="rounded-[calc(1.5rem-1px)] bg-white p-6 sm:p-8 dark:bg-[#1d1a4a]">
                  <p className="leading-7">{study.outcome}</p>
                </div>
              </Reveal>

              <Reveal as="blockquote" className="mt-10 border-l-4 border-fuchsia-600 pl-6">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">Takeaway</p>
                <p className="mt-3 text-xl sm:text-2xl font-ovo leading-snug">{study.takeaway}</p>
              </Reveal>
            </section>
          </article>
        </div>

        <nav aria-label="Next case study" className="mt-24">
          <Link
            href={`/case-studies/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-3xl border border-gray-300 bg-white/60 backdrop-blur p-6 sm:p-8 hover:bg-lightHover transition dark:bg-white/5 dark:border-white/15 dark:hover:bg-darkButton"
          >
            <span>
              <span className="block text-sm text-gray-600 dark:text-gray-300">Next case study</span>
              <span className="block mt-1 text-2xl sm:text-3xl font-ovo">{next.title}</span>
            </span>
            <ArrowRight className="w-7 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </nav>
      </div>
    </main>
  );
}
