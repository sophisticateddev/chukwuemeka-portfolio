import FadeUp from "./FadeUp";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";
import Terminal from "./Terminal";
import Arrow from "./Arrow";
import { t, type Locale } from "@/lib/i18n";
import { adplistUrl, mentoringReviews } from "@/lib/contact";

export default function About({ locale }: { locale: Locale }) {
  const d = t(locale).about;
  const ai = t(locale).ai;
  const { skills, mentoring } = d;
  return (
    <section aria-labelledby="about-title" id="about" className="border-t border-line py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          label={d.label}
          title={d.title}
          titleMuted={d.titleMuted}
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <FadeUp className="space-y-6 text-lg text-muted">
            {d.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="text-ink">{d.closing}</p>
          </FadeUp>

          <FadeUp delay={0.1} className="space-y-8">
            <div>
              <h3 className="eyebrow mb-4">{d.disciplines}</h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <Tag as="li" size="md" key={s}>
                    {s}
                  </Tag>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="eyebrow text-accent">{mentoring.label}</p>
              <h3 className="mt-3 font-serif text-xl font-medium tracking-[-0.01em]">{mentoring.title}</h3>
              <p className="mt-2 text-muted">{mentoring.body}</p>{" "}
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-ink">{mentoring.stats}</p>{" "}
              {/* Mentees' words, quoted as written on ADPList */}
              <ul className="mt-5 space-y-5">
                {mentoringReviews.map((r) => (
                  <li key={r.name}>
                    <figure className="border-l-2 border-accent pl-4">
                      <blockquote lang="en" className="text-ink">“{r.quote}”</blockquote>{" "}
                      <figcaption className="mt-2 text-sm text-muted">
                        {r.name}, <span lang="en">{r.role}</span>, {r.date[locale]}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              <a
                href={adplistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex min-h-[44px] items-center gap-1.5 font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
              >
                {mentoring.reviewsLink}
                <Arrow
                  direction="up-right"
                  size={14}
                  className="transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
                <span className="sr-only">{t(locale).newTab}</span>
              </a>
            </div>
          </FadeUp>
        </div>

        {/* Proof of the "build it with AI" claim in the hero: this site */}
        <FadeUp delay={0.1}>
          <figure className="mt-10 grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-[1fr_1.4fr]">
            <figcaption className="flex flex-col justify-center p-6 md:p-8">
              <p className="eyebrow text-accent">{ai.proofLabel}</p>
              <p className="mt-4 font-serif text-[1.75rem] font-medium tracking-[-0.01em]">{ai.proofTitle}</p>
              <p className="mt-3 text-muted">{ai.proofBody}</p>
            </figcaption>
            <Terminal />
          </figure>
        </FadeUp>
      </div>
    </section>
  );
}
