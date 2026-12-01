import Link from "next/link";
import Arrow from "@/components/Arrow";
import type { Project } from "@/lib/data";
import { localeHref, t, type Locale } from "@/lib/i18n";

/** The big link to the next case study that ends every project page. */
export default function NextCaseStudy({ next, locale }: { next: Project; locale: Locale }) {
  const L = t(locale).caseStudy;
  return (
    <nav aria-label={L.next} className="container-page py-16 md:py-24">
      <Link
        href={localeHref(locale, `/work/${next.slug}`)}
        className="group flex flex-col gap-4 border-t-2 border-ink pt-8 md:flex-row md:items-end md:justify-between"
      >
        <span>
          <span className="block font-mono text-xs uppercase tracking-[0.14em] text-muted">{L.next}</span>
          <span className="mt-4 block font-serif text-4xl font-medium tracking-[-0.02em] transition-colors group-hover:text-accent md:text-6xl">
            {next.title}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-control transition-[background-color,border-color,color,transform] duration-300 ease-out group-hover:border-accent group-hover:bg-accent group-hover:text-onaccent motion-safe:group-hover:translate-x-1"
        >
          <Arrow size={20} />
        </span>
      </Link>
    </nav>
  );
}
