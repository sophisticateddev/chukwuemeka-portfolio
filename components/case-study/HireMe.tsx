import Arrow from "@/components/Arrow";
import { email, linkedinUrl } from "@/lib/contact";
import { t, type Locale } from "@/lib/i18n";
import { regionCopy, type Region } from "@/lib/region";
import { RegionCv, RegionStatus } from "./RegionAware";

/** Ends every case study: who to contact and how, so nobody has to go looking. */
export default function HireMe({ locale }: { locale: Locale }) {
  const L = t(locale).caseStudy.hire;
  const variants = Object.fromEntries(
    (["intl", "ca", "us"] as Region[]).map((r) => [r, regionCopy(r, locale)]),
  ) as Record<Region, ReturnType<typeof regionCopy>>;
  return (
    <section aria-labelledby="hire-title" className="container-page pt-16 md:pt-24">
      <div className="rounded-3xl border border-line bg-surface p-7 sm:p-10 md:p-12">
        <RegionStatus openToWork={t(locale).hero.openToWork} variants={variants} />
        <h2
          id="hire-title"
          className="mt-5 max-w-[22ch] font-serif text-3xl font-medium leading-[1.08] tracking-[-0.02em] md:text-5xl"
        >
          {L.title}
        </h2>{" "}
        <p className="mt-4 text-lg text-ink">{L.terms}</p>{" "}
        <p className="mt-1 text-lg text-muted">{L.body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={`mailto:${email}`} className="btn-primary group">
            {L.email}
            <span className="sr-only">{t(locale).contact.ctaHint}</span>
            <Arrow className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1" />
          </a>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary group">
            LinkedIn
            <Arrow
              direction="up-right"
              size={14}
              className="transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
            <span className="sr-only">{t(locale).newTab}</span>
          </a>
          <RegionCv variants={variants} where="case-study" />
        </div>
      </div>
    </section>
  );
}
