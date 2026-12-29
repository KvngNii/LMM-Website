import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import CountUp from "@/components/CountUp";
import ClipReveal from "@/components/ClipReveal";
import { caseStudies } from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  const title = `${c.client} | LMM`;
  return { title, description: c.headline, openGraph: { title, description: c.headline, type: "article" } };
}

/** Splits "$19,690" or "1,200+" into the pieces the count up needs. */
function parseFigure(f: string) {
  const m = f.match(/^(\D*)([\d,]+)(\D*)$/);
  return m ? { prefix: m[1], to: Number(m[2].replace(/,/g, "")), suffix: m[3] } : null;
}

// Staggered placements for gallery images on desktop. Everything stacks on phones.
const slots = [
  "md:col-span-7",
  "md:col-span-5 md:mt-28",
  "md:col-span-4 md:col-start-2",
  "md:col-span-3 md:col-start-8 md:mt-20",
  "md:col-span-8",
  "md:col-span-4 md:mt-24",
];

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = caseStudies.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const c = caseStudies[i];
  const next = caseStudies[(i + 1) % caseStudies.length];
  const [hero, ...rest] = c.gallery;
  const resultCols = c.results.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";

  return (
    <>
      {/* 1. Hero: big name, one picture, one number */}
      <section data-nav="dark" className="relative isolate overflow-hidden bg-charcoal text-ivory">
        {/* The soft blurred copy of the image fills the screen, so a small source file never has to be stretched. */}
        <Image src={hero.src} alt="" aria-hidden="true" fill priority sizes="50vw" className="-z-10 scale-125 object-cover opacity-40 blur-[70px]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/30 via-transparent to-charcoal" />

        <div className="flex min-h-[100svh] flex-col px-4 pb-10 pt-28 md:px-8 md:pb-14">
          <div className="flex items-start justify-between gap-6">
            <Link href="/#work" className="eyebrow link-u"><span aria-hidden="true">← </span>All work</Link>
            <p className="eyebrow max-w-[28ch] text-right text-ivory/80">{c.kind}</p>
          </div>

          <div className="flex flex-1 items-center justify-center py-8 md:py-4">
            <ClipReveal onLoad className="h-[42svh] md:h-[50svh]">
              <Image src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} priority sizes="(min-width: 768px) 60vw, 90vw" className="h-full w-auto max-w-full object-cover" />
            </ClipReveal>
          </div>

          <div className="relative z-10 flex flex-col gap-8 md:-mt-16 md:flex-row md:items-end md:justify-between">
            <Reveal as="h1" className="max-w-[12ch] text-[clamp(3rem,10vw,10rem)] font-medium leading-[0.9] tracking-[-0.05em]">
              {c.client}
            </Reveal>
            {c.stat && (
              <p className="text-orange md:text-right">
                <span className="block text-[clamp(2.8rem,7.5vw,7.5rem)] font-medium leading-none tracking-[-0.045em]">{c.stat}</span>
                <span className="serif mt-2 block text-2xl md:text-4xl">{c.statLabel}</span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. The idea in one line, with the long brief tucked away */}
      <section data-nav="light" className="bg-ivory px-4 py-24 md:px-8 md:py-40">
        <Reveal as="h2" className="display-lg max-w-[18ch]">{c.headline}</Reveal>

        {c.links.length > 0 && (
          <ul className="mt-16 border-t border-charcoal/20 md:mt-24">
            {c.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-6 border-b border-charcoal/20 py-6 text-[clamp(1.6rem,3.6vw,3.4rem)] font-medium tracking-[-0.035em] transition-[padding] duration-500 ease-out-expo hover:pl-4 md:py-8">
                  <span>{l.label}<span className="sr-only"> (opens in a new tab)</span></span>
                  <span aria-hidden="true" className="serif transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <details className="group mt-12 max-w-[64ch] border-t border-charcoal/20 md:mt-16">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
            Read the brief
            <span aria-hidden="true" className="serif text-3xl leading-none transition-transform duration-500 ease-out-expo group-open:rotate-45">+</span>
          </summary>
          <div className="space-y-8 pb-8 text-charcoal/80">
            <div><h3 className="eyebrow mb-3 text-charcoal/70">The objective</h3><p className="body-lg">{c.objective}</p></div>
            <div><h3 className="eyebrow mb-3 text-charcoal/70">The challenge</h3><p className="body-lg">{c.challenge}</p></div>
          </div>
        </details>
      </section>

      {/* 3. Results as big numbers */}
      <section data-nav="light" className="bg-orange px-4 py-24 text-charcoal md:px-8 md:py-40">
        <p className="eyebrow mb-10 text-charcoal/80 md:mb-14">The results</p>
        <ul className={`grid gap-px border-y border-charcoal/25 bg-charcoal/25 ${resultCols}`}>
          {c.results.map((r, n) => {
            const f = r.figure ? parseFigure(r.figure) : null;
            return (
              <li key={r.label} className="flex min-h-[220px] flex-col justify-between gap-10 bg-orange p-6 md:min-h-[340px] md:p-8">
                <span className="eyebrow text-charcoal/70">{String(n + 1).padStart(2, "0")}</span>
                {r.figure ? (
                  <div>
                    <p className="display-lg">{f ? <CountUp to={f.to} prefix={f.prefix} suffix={f.suffix} /> : r.figure}</p>
                    <p className="mt-3 text-lg font-medium leading-snug tracking-tight">{r.label}</p>
                  </div>
                ) : (
                  <p className="serif text-[clamp(1.7rem,2.6vw,2.6rem)] leading-[1.1]">{r.label}</p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* 4. What we did, as a typographic list */}
      <section data-nav="dark" className="bg-charcoal px-4 py-24 text-ivory md:px-8 md:py-40">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <p className="eyebrow mb-6 text-ivory/70">What we did</p>
              <p className="serif max-w-[16ch] text-3xl text-orange md:text-4xl">{c.didLead}</p>
            </div>
          </div>
          <ol className="border-t border-ivory/20 md:col-span-8">
            {c.did.map((d, n) => (
              <li key={d}>
                <Reveal as="div" variant="fade" className="group flex items-baseline gap-5 border-b border-ivory/20 py-6 md:gap-8 md:py-8">
                  <span className="eyebrow w-7 shrink-0 text-ivory/50">{String(n + 1).padStart(2, "0")}</span>
                  <span className="text-[clamp(1.4rem,2.7vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] transition-colors duration-500 group-hover:text-orange">{d}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. The work itself */}
      {rest.length > 0 && (
        <section data-nav="light" className="bg-ivory px-4 py-24 md:px-8 md:py-40">
          <p className="eyebrow mb-10 text-charcoal/70 md:mb-14">The work</p>
          <div className="grid items-start gap-6 md:grid-cols-12 md:gap-8">
            {rest.map((g, n) => (
              <div key={g.src} className={slots[n % slots.length]}>
                <ClipReveal>
                  <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 768px) 55vw, 100vw" className="h-auto w-full" style={{ maxWidth: g.w * 1.3 }} />
                </ClipReveal>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Next case study */}
      <section data-nav="dark" className="group relative isolate overflow-hidden bg-charcoal text-ivory">
        <Image src={next.gallery[0].src} alt="" aria-hidden="true" fill sizes="50vw" className="-z-10 scale-125 object-cover opacity-25 blur-[70px] transition-opacity duration-700 group-hover:opacity-50" />
        <Link href={`/work/${next.slug}`} className="block px-4 py-28 md:px-8 md:py-44">
          <span className="eyebrow mb-8 block text-ivory/70">Next case study</span>
          <span className="display-xl block max-w-[12ch]">
            {next.client} <span className="serif inline-block text-orange transition-transform duration-500 ease-out-expo group-hover:translate-x-3" aria-hidden="true">→</span>
          </span>
          <span className="mt-6 block text-lg text-ivory/80">{next.kind}</span>
        </Link>
      </section>

      <CTA />
    </>
  );
}
