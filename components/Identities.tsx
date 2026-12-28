"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import { identities } from "@/lib/content";
import { site, bookingLinkProps } from "@/lib/site";
import Reveal from "./Reveal";

/**
 * Brand identity boards on a horizontal track. On desktop the section pins and the track slides
 * sideways as you scroll (same sticky pattern as the services stepper). On phones, and when reduced
 * motion is on, it is a plain swipeable row.
 */
export default function Identities() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const w = wrap.current;
    const t = track.current;
    if (!w || !t) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
      const setHeight = () => { w.style.height = `${dist() + window.innerHeight}px`; };
      setHeight();
      w.dataset.pinned = "true";
      ScrollTrigger.addEventListener("refreshInit", setHeight);

      gsap.to(t, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: w, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", setHeight);
        w.style.height = "";
        delete w.dataset.pinned;
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="identities" data-nav="dark" className="bg-charcoal text-ivory">
      <div ref={wrap} className="hs">
        <div className="hs-stage flex flex-col justify-center gap-10 py-24 md:py-0">
          <div className="px-4 md:px-8 md:pt-20">
            <p className="eyebrow mb-6 text-ivory/70">Selected identities</p>
            <Reveal as="h2" className="display-lg max-w-[16ch]">
              Brands built to <span className="serif text-orange">be recognised.</span>
            </Reveal>
          </div>

          <div className="hs-scroll no-scrollbar">
            <div ref={track} className="flex w-max gap-4 px-4 pr-[12vw] md:gap-6 md:px-8">
              {identities.map((b) => (
                <figure key={b.name} className="shrink-0">
                  <div className="h-[46svh] min-h-[260px] md:h-[52svh]">
                    <Image src={b.image} alt={b.alt} width={b.w} height={b.h} sizes="(min-width: 768px) 60vh, 80vw" className="h-full w-auto max-w-none rounded-[4px] object-cover" />
                  </div>
                  <figcaption className="mt-4 flex items-baseline justify-between gap-6 text-sm">
                    <span className="text-base font-semibold tracking-tight">{b.name}</span>
                    <span className="text-ivory/70">{b.kind}, {b.place}</span>
                  </figcaption>
                </figure>
              ))}

              <div className="flex shrink-0 flex-col justify-between rounded-[4px] border border-ivory/25 p-6 md:p-8" style={{ width: "min(80vw, 380px)" }}>
                <p className="display-md">Your brand <span className="serif text-orange">next.</span></p>
                <div>
                  <p className="mb-6 max-w-[28ch] text-ivory/80">Tell us what you are building and we will map the first step.</p>
                  <a href={site.bookingUrl} {...bookingLinkProps} className="btn btn-orange">Book a call</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
