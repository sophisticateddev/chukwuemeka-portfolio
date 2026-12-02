import Link from "next/link";
import Arrow from "@/components/Arrow";
import type { CaseStudy, QuickLook, Scene } from "@/lib/case-study";
import type { Project } from "@/lib/data";
import { localeHref, t, type Locale } from "@/lib/i18n";
import Metric from "@/components/Metric";
import Clip, { PHONE_WIDTH } from "./Clip";
import MotionToggle from "./MotionToggle";
import HireMe from "./HireMe";
import NextCaseStudy from "./NextCaseStudy";
import OldSectionLinks from "./OldSectionLinks";
import Playable from "./playable";
import ViewSwitch from "./ViewSwitch";

/** The short version of a case study: play it, watch it, get the point. The full story is one link away. */
export default function QuickLookView({
  project,
  cs,
  quick,
  next,
  locale,
}: {
  project: Project;
  cs: CaseStudy;
  quick: QuickLook;
  next: Project;
  locale: Locale;
}) {
  const L = t(locale).caseStudy;
  const full = localeHref(locale, `/work/${project.slug}/full`);
  // The note and the pause-all switch are said once, above the first group of clips
  const firstWays = quick.groups?.findIndex((x) => x.layout === "ways");
  const key = quick.keyDecision ? cs.decisions?.items[quick.keyDecision - 1] : undefined;

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <OldSectionLinks ids={Object.keys(L.sections)} full={full} />
      <header className="container-page pb-16 pt-24 md:pb-24 md:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <Link
            href={localeHref(locale, "/work")}
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <Arrow direction="left" className="transition-transform duration-300 ease-out motion-safe:group-hover:-translate-x-1" />{" "}
            {L.allWork}
          </Link>
          <ViewSwitch slug={project.slug} view="quick" locale={locale} />
        </div>

        {/* On phones the game comes straight after the headline. On large screens it sits beside the words. */}
        <div className="mt-5 grid grid-cols-1 gap-x-14 gap-y-7 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:grid-rows-2 lg:gap-y-5">
          <div className="lg:self-end">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              <span className="text-ink">{project.title}</span>
              {cs.status && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {cs.status}
                  </span>
                </>
              )}
            </p>
            <h1 className="mt-4 font-serif text-[2.625rem] font-medium leading-[1.04] tracking-[-0.02em] md:text-6xl lg:mt-5 xl:text-[4.25rem]">
              {quick.headline}
            </h1>{" "}
            {quick.lede && <p className="mt-4 max-w-[40ch] text-base text-ink md:text-lg">{quick.lede}</p>}
          </div>
          {quick.playable && (
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <Playable note={quick.playable.note} game={quick.playable.game} locale={locale} />
            </div>
          )}
          <div>
            <p className="max-w-[34ch] text-lg text-muted md:text-xl">{quick.role}</p>
            {cs.liveUrl && (
              <a href={cs.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group mt-6 w-full sm:w-auto lg:mt-7">
                {quick.playable && !quick.playable.game ? L.playLive : (cs.liveLabel ?? L.viewLive)}
                <Arrow direction="up-right" className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5" />
                <span className="sr-only">{t(locale).newTab}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* What a hiring manager needs before the clips: the problem, the decision that mattered, the result */}
      {key && (
        <section aria-label={L.summary} className="border-t border-line">
          <dl className="container-page grid md:grid-cols-3">
            {[
              { k: L.problem, v: cs.summary.problem },
              { k: L.keyDecision, v: key.title, href: `${full}#decision-${quick.keyDecision}` },
              { k: L.result, v: cs.summary.result },
            ].map((row) => (
              <div key={row.k} className="border-b border-line py-6 md:border-b-0 md:border-l md:px-8 md:py-10 md:first:border-l-0 md:first:pl-0 md:last:pr-0">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{row.k}</dt>{" "}
                <dd className="mt-3 text-ink">
                  {row.href ? (
                    <>
                      <span className="font-serif text-xl font-medium leading-snug tracking-[-0.01em] md:text-2xl">{row.v}</span>
                      <Link
                        href={row.href}
                        data-track="case-study-view"
                        data-track-view="full"
                        data-track-where="key-decision"
                        className="group mt-3 flex min-h-[44px] w-fit items-center gap-1.5 text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                      >
                        {L.readDecision}
                        <Arrow size={14} className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0.5" />
                      </Link>
                    </>
                  ) : (
                    row.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {quick.groups?.map((group, g) => (
        <section data-zoom-list key={group.title} aria-labelledby={`quick-${g}`} className="border-t border-line py-16 md:py-24">
          <div className="container-page">
            {group.layout === "return" ? (
              // Heading and captions down the side, the two screens beside them
              <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,38rem)] lg:gap-16">
                <GroupTitle id={`quick-${g}`} title={group.title} />
                <ul className="grid gap-14 sm:grid-cols-2 sm:gap-8">
                  {group.scenes.map((scene, i) => (
                    <li key={scene.title} className={i ? "sm:pt-20" : ""}>
                      <SceneFigure scene={scene} locale={locale} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : group.layout === "system" ? (
              <>
                <GroupTitle id={`quick-${g}`} title={group.title} />
                <ul className="mt-12 grid items-start gap-14 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-12">
                  {group.scenes.map((scene) => (
                    <li key={scene.title}>
                      <SceneFigure scene={scene} locale={locale} sizes={scene.media[0].frame === "window" ? "(min-width: 768px) 700px, 100vw" : undefined} />
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              // The first scene large and centred, the rest in pairs under it
              <>
                <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
                  <div>
                    <GroupTitle id={`quick-${g}`} title={group.title} />
                    {quick.clipsNote && g === firstWays && <p className="mt-3 text-muted">{quick.clipsNote}</p>}
                  </div>
                  {g === firstWays && <MotionToggle locale={locale} />}
                </div>
                <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2">
                  {group.scenes.map((scene) => (
                    <li key={scene.title} className={scene.media.length > 1 ? "rounded-[2rem] bg-surface px-3 py-8 sm:col-span-2 sm:px-10 sm:py-12" : ""}>
                      <SceneFigure scene={scene} locale={locale} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      ))}

      {quick.proof && (
        <section aria-label={L.result} className="border-t border-line py-16 md:py-24">
          <div className="container-page">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
              {quick.proof.results.map((m) => (
                <div key={m.label} className="flex flex-col-reverse justify-end gap-3 border-l border-line pl-5">
                  <dt className="text-sm text-muted">{m.label}</dt>{" "}
                  <dd className="whitespace-nowrap font-serif text-[1.75rem] font-medium leading-none tracking-[-0.02em] text-accent sm:text-4xl lg:text-5xl">
                    <Metric value={m.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="mt-14 grid border-t border-ink/40 md:grid-cols-3">
              {quick.proof.facts.map((f) => (
                <div key={f.label} className="border-b border-line py-5 md:border-b-0 md:border-l md:px-6 md:py-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0">
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{f.label}</dt>{" "}
                  <dd className="mt-2 text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <div className="container-page">
        <Link
          href={full}
          data-track="case-study-view"
          data-track-view="full"
          data-track-where="end"
          className="group flex items-center justify-between gap-6 border-y border-line py-6 transition-colors hover:border-accent md:py-8"
        >
          <span className="min-w-0">
            <span className="block font-serif text-2xl font-medium leading-tight tracking-[-0.01em] md:text-4xl">{L.readFull}</span>
            <span className="mt-1.5 block text-sm text-muted md:text-base">{L.readFullNote}</span>
          </span>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-onaccent transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1 md:h-14 md:w-14">
            <Arrow />
          </span>
        </Link>
      </div>

      <HireMe locale={locale} />
      <NextCaseStudy next={next} locale={locale} />
    </main>
  );
}

function GroupTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="max-w-[14ch] font-serif text-[2rem] font-medium leading-[1.1] tracking-[-0.015em] md:text-[2.75rem]">
      {title}
    </h2>
  );
}

/** A clip with its name and one line about it */
function SceneFigure({ scene, locale, sizes }: { scene: Scene; locale: Locale; sizes?: string }) {
  const maxWidth =
    scene.media[0].frame === "window" ? undefined : scene.media.length > 1 ? `calc(${PHONE_WIDTH} * 2 + 2rem)` : PHONE_WIDTH;
  return (
    <figure className="mx-auto" style={{ maxWidth }}>
      <Clip media={scene.media} locale={locale} sizes={sizes} />
      <figcaption className={`mt-4 ${scene.media.length > 1 ? "text-center" : ""}`}>
        <h3 className="font-serif text-2xl font-medium tracking-tight">{scene.title}</h3>{" "}
        <p className="mt-1 text-muted">{scene.caption}</p>
      </figcaption>{" "}
    </figure>
  );
}
