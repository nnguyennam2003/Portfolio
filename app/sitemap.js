import { caseStudies, siteConfig } from "@/app/data/content";

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: siteConfig.url, lastModified, priority: 1 },
    ...caseStudies.map(({ slug }) => ({
      url: `${siteConfig.url}/case-studies/${slug}`,
      lastModified,
      priority: 0.8,
    })),
  ];
}
