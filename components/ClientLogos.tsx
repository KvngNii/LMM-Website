import { clientLogos } from "@/lib/content";

/**
 * Slow scrolling strip of client marks. The logo images are cut from the proposal on the same ivory
 * as the page, so they sit flat with no boxes. The second group is a copy for the seamless loop.
 */
export default function ClientLogos() {
  const group = (hidden: boolean) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {clientLogos.map((l) => (
        <li key={l.src} className="flex h-20 shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.src} alt={hidden ? "" : l.alt} width={l.w} height={l.h} loading="lazy" decoding="async" className="max-h-16 w-auto max-w-[200px] object-contain md:max-h-[72px]" />
        </li>
      ))}
    </ul>
  );

  return (
    <section data-nav="light" aria-label="Brands we have worked with" className="bg-ivory py-14 md:py-20">
      <p className="eyebrow mb-8 px-4 text-charcoal/70 md:px-8">Brands we have worked with</p>
      <div className="marquee-wrap marquee-fade">
        <div className="marquee" style={{ ["--marquee-dur" as string]: "70s" }}>
          {group(false)}
          {group(true)}
        </div>
      </div>
    </section>
  );
}
