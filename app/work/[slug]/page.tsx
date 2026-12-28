import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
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
  return {
    title,
    description: c.objective,
    openGraph: { title, description: c.objective, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = caseStudies.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const c = caseStudies[i];
  const next = caseStudies[(i + 1) % caseStudies.length];
  const [hero, ...rest] = c.gallery;

  return (
    <>
      <article data-nav="dark" className="bg-charcoal px-4 pb-28 pt-36 text-ivory md:px-8 md:pb-44 md:pt-44">
        <Link href="/#work" className="eyebrow link-u text-ivory/70">
          <span aria-hidden="true">← </span>All work
        </Link>

        <div className="mt-12 grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6 text-ivory/70">{c.kind}</p>
            <Reveal as="h1" className="display-xl">
              {c.client}
            </Reveal>
            {c.stat && (
              <p className="mt-10 text-orange">
                <span className="display-lg block">{c.stat}</span>
                <span className="serif mt-1 block text-3xl md:text-4xl">{c.statLabel}</span>
              </p>
            )}
            {c.links.length > 0 && (
              <ul className="mt-10 flex flex-wrap gap-3">
                {c.links.map((l, n) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={`btn ${n === 0 ? "btn-orange" : "btn-ghost-light"}`}>
                      {l.label} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <figure className="md:col-span-5">
            <Image
              src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="h-auto max-h-[70svh] w-full rounded-[4px] object-cover md:ml-auto"
              style={{ maxWidth: hero.w * 1.3 }}
            />
          </figure>
        </div>

        <div className="mt-24 border-t border-ivory/20 md:mt-36">
          {[
            { label: "The objective", body: <Reveal as="p" className="body-lg max-w-[56ch]">{c.objective}</Reveal> },
            { label: "The challenge", body: <Reveal as="p" className="body-lg max-w-[56ch]">{c.challenge}</Reveal> },
            {
              label: "What we did",
              body: (
                <>
                  <p className="body-lg mb-6 max-w-[56ch]">{c.didLead}</p>
                  <ul className="border-t border-ivory/20">
                    {c.did.map((d) => <li key={d} className="border-b border-ivory/20 py-3">{d}</li>)}
                  </ul>
                </>
              ),
            },
            {
              label: "The results",
              body: (
                <ul className="border-t border-ivory/20">
                  {c.results.map((r, n) => (
                    <li key={r} className={`border-b border-ivory/20 py-3 ${n === 0 && c.stat ? "font-semibold text-orange" : ""}`}>{r}</li>
                  ))}
                </ul>
              ),
            },
          ].map((row) => (
            <section key={row.label} className="grid gap-4 border-b border-ivory/20 py-10 md:grid-cols-12 md:gap-8 md:py-14">
              <h2 className="eyebrow text-ivory/70 md:col-span-4">{row.label}</h2>
              <div className="md:col-span-8">{row.body}</div>
            </section>
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-24 md:mt-36">
            <p className="eyebrow mb-8 text-ivory/70">The work</p>
            <div className="columns-1 gap-4 md:columns-2 md:gap-6">
              {rest.map((g) => (
                <figure key={g.src} className="mb-4 break-inside-avoid md:mb-6">
                  <Image
                    src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full rounded-[4px]" style={{ maxWidth: g.w * 1.3 }}
                  />
                </figure>
              ))}
            </div>
          </div>
        )}
      </article>

      <section data-nav="light" className="bg-ivory px-4 py-20 md:px-8 md:py-32">
        <p className="eyebrow mb-6 text-charcoal/70">Next case study</p>
        <Link href={`/work/${next.slug}`} className="group inline-block">
          <span className="display-lg block">{next.client} <span className="serif inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-2" aria-hidden="true">→</span></span>
          <span className="mt-3 block text-charcoal/70">{next.kind}</span>
        </Link>
      </section>

      <CTA />
    </>
  );
}
