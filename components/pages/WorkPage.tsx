import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseStudyView from "@/components/case-study/CaseStudyView";
import QuickLookView from "@/components/case-study/QuickLookView";
import { alternates } from "@/lib/alternates";
import { getProjects } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";

/** A case study page, shared by /work/<slug> and /fr/work/<slug>. */
export const workParams = () =>
  getProjects("en")
    .filter((p) => p.caseStudy)
    .map((p) => ({ slug: p.slug }));

/** Only projects with a Quick look have a separate full story at /work/<slug>/full. */
export const fullWorkParams = (locale: Locale) =>
  getProjects(locale)
    .filter((p) => p.caseStudy?.quickLook)
    .map((p) => ({ slug: p.slug }));

export function workMetadata(locale: Locale, slug: string, view: "default" | "full" = "default"): Metadata {
  const project = getProjects(locale).find((p) => p.slug === slug);
  if (!project) return {};
  const full = view === "full";
  const title = `${project.title}${full ? `: ${t(locale).caseStudy.fullStory}` : ""} — Chukwuemeka Iheonye`;
  // A very short, punchy headline makes a poor share description, so those pages use the card description
  const headline = project.caseStudy?.headline;
  const description = headline && headline.length > 60 ? headline : project.description;
  const shareImage = project.cover
    ? { url: `/og/work/${project.slug}.jpg`, width: 1200, height: 630, alt: t(locale).caseStudy.shareAlt(project.title) }
    : "/opengraph-image";
  return {
    title,
    description: project.description,
    alternates: alternates(locale, `/work/${slug}${full ? "/full" : ""}`),
    // Each case study shares with its own cover (made by scripts/og-images.py); the site-wide image is the fallback.
    openGraph: { title, description, type: "article", locale: t(locale).ogLocale, images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}

export default function WorkPage({
  locale,
  slug,
  view = "default",
}: {
  locale: Locale;
  slug: string;
  view?: "default" | "full";
}) {
  const projects = getProjects(locale);
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project?.caseStudy) notFound();
  const next = projects[(index + 1) % projects.length];
  if (view === "full" && !project.caseStudy.quickLook) notFound();
  if (view === "default" && project.caseStudy.quickLook) {
    return <QuickLookView project={project} cs={project.caseStudy} quick={project.caseStudy.quickLook} next={next} locale={locale} />;
  }
  return <CaseStudyView project={project} cs={project.caseStudy} next={next} locale={locale} />;
}
