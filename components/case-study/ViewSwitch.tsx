import Link from "next/link";
import { localeHref, t, type Locale } from "@/lib/i18n";

/** Quick look or Full story. Real links, so each version can be shared and works without JavaScript. */
export default function ViewSwitch({ slug, view, locale }: { slug: string; view: "quick" | "full"; locale: Locale }) {
  const L = t(locale).caseStudy;
  const views = [
    { id: "quick", label: L.quickLook, href: `/work/${slug}` },
    { id: "full", label: L.fullStory, href: `/work/${slug}/full` },
  ] as const;
  return (
    <nav aria-label={L.versions} className="flex gap-5">
      {views.map((v) => (
        <Link
          key={v.id}
          href={localeHref(locale, v.href)}
          aria-current={v.id === view ? "page" : undefined}
          data-track="case-study-view"
          data-track-view={v.id}
          className={`inline-flex min-h-[44px] items-center text-sm transition-colors ${v.id === view ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}
        >
          <span
            className={`relative ${v.id === view ? "after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:bg-accent forced-colors:underline" : ""}`}
          >
            {v.label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
