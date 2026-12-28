import Image from "next/image";
import { covers } from "@/lib/content";

/** Row of album and single cover art, moving the other way to the client logos. */
export default function CoverArt() {
  const group = (hidden: boolean) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {covers.map((src, i) => (
        <li key={src} className="shrink-0">
          <Image src={src} alt={hidden ? "" : `Cover art ${i + 1}`} width={600} height={600} sizes="(min-width: 768px) 260px, 200px" className="h-[200px] w-[200px] rounded-[4px] object-cover md:h-[260px] md:w-[260px]" />
        </li>
      ))}
    </ul>
  );

  return (
    <section data-nav="dark" aria-label="Cover art" className="bg-charcoal pb-24 pt-4 text-ivory md:pb-40">
      <p className="eyebrow mb-8 px-4 text-ivory/70 md:px-8">Cover art and designs</p>
      <div className="marquee-wrap marquee-fade">
        <div className="marquee marquee-rev" style={{ ["--marquee-dur" as string]: "80s" }}>
          {group(false)}
          {group(true)}
        </div>
      </div>
    </section>
  );
}
