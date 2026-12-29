"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";
import { heroWords } from "@/lib/content";
import { site, bookingLinkProps } from "@/lib/site";
import Parallax from "./Parallax";

// How far words travel out of the mask. The serif ascenders and descenders overhang the line
// box, so 105% left a sliver of the old word showing.
const PARK = 170;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const swap = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    registerGsap();
    const reduce = prefersReducedMotion();
    const words = Array.from(swap.current?.querySelectorAll<HTMLElement>("[data-word]") ?? []);
    const chars = words.map((w) => Array.from(w.querySelectorAll<HTMLElement>("[data-c]")));
    if (!words.length) return;

    let call: gsap.core.Tween | undefined;
    const ctx = gsap.context(() => {
      // Resting state: first word in place, the rest parked below their masks.
      chars.slice(1).forEach((c) => gsap.set(c, { yPercent: PARK }));
      if (reduce) return;

      // Intro: lines rise out of their masks, then the supporting copy fades up.
      gsap.set("[data-hero-line]", { yPercent: 110 });
      gsap.set("[data-hero-fade]", { opacity: 0, y: 24 });
      gsap.set("[data-hero-bg]", { opacity: 0 });
      const intro = gsap.timeline({ delay: 0.15, defaults: { ease: "power3.out" } });
      intro.to("[data-hero-bg]", { opacity: 1, duration: 1.8, ease: "power2.out" }, 0)
           .to("[data-hero-line]", { yPercent: 0, duration: 1, stagger: 0.09 }, 0)
           .to("[data-hero-fade]", { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, "-=0.55");

      // Word swap: hold 4.3s, swap 0.6s, 32ms stagger between letters.
      let i = 0;
      const loop = () => {
        const cur = chars[i];
        const nxt = chars[(i + 1) % chars.length];
        const tl = gsap.timeline({ onComplete: () => { i = (i + 1) % chars.length; call = gsap.delayedCall(4.3, loop); } });
        tl.to(cur, { yPercent: -PARK, duration: 0.6, ease: "power3.inOut", stagger: 0.032 }, 0)
          .fromTo(nxt, { yPercent: PARK }, { yPercent: 0, duration: 0.6, ease: "power3.inOut", stagger: 0.032 }, 0.06);
      };
      call = gsap.delayedCall(4.3 + 1.4, loop);
    }, root);

    return () => { call?.kill(); ctx.revert(); };
  }, []);

  const widest = heroWords.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <section ref={root} data-nav="dark" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-charcoal px-4 pb-10 pt-28 text-ivory md:px-8">
      {/* Team photo. It runs to the edge of the hero and dissolves into the charcoal, so there is no frame around it:
          down into the headline on phones, left into the text on desktop. */}
      <div data-hero-bg className="absolute inset-x-0 top-0 h-[68%] lg:bottom-0 lg:left-auto lg:right-0 lg:top-12 lg:h-auto lg:w-[60%]">
        <Parallax className="h-full w-full !rounded-none">
          <Image src="/img/hero-team.webp" alt="Two LMM Africa team members in black LMM shirts, smiling as they work together at a laptop." fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-[58%_50%] lg:object-[60%_50%]" />
        </Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/35 to-transparent lg:bg-gradient-to-r lg:from-charcoal lg:via-charcoal/40 lg:to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-charcoal to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-charcoal to-transparent lg:h-48" />
      </div>

      <div className="relative z-10 grid grid-cols-1 items-end gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <h1 className="display-xl" aria-label={`We build brands that ${heroWords.join(", ")}.`}>
            <span aria-hidden="true" className="block">
              <span className="block overflow-hidden pb-[0.08em]"><span data-hero-line className="block">We build</span></span>
              <span className="block overflow-hidden pb-[0.08em]"><span data-hero-line className="block">brands that</span></span>
              <span className="-mb-[0.34em] -ml-[0.14em] -mt-[0.24em] block overflow-hidden pb-[0.34em] pl-[0.14em] pt-[0.24em]">
                <span data-hero-line className="block">
                  <span ref={swap} className="serif relative -mb-[0.3em] -ml-[0.14em] -mt-[0.22em] inline-block overflow-hidden pb-[0.3em] pl-[0.14em] pr-[0.12em] pt-[0.22em] align-top text-orange">
                    <span className="invisible">{widest}.</span>
                    {heroWords.map((w) => (
                      <span key={w} data-word className="absolute left-[0.14em] top-[0.22em] whitespace-nowrap">
                        {(w + ".").split("").map((ch, k) => (
                          <span key={k} data-c className="inline-block">{ch}</span>
                        ))}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </span>
          </h1>

          <div className="mt-10 flex max-w-xl flex-col gap-8">
            <p data-hero-fade className="body-lg text-ivory/80">
              A brand and creative partner for founders who care about what they build. Strategy, identity, content and marketing from one team.
            </p>
            <div data-hero-fade className="flex flex-wrap gap-3">
              <a href={site.bookingUrl} {...bookingLinkProps} className="btn btn-orange">Book a call</a>
              <a href="#work" className="btn btn-ghost-light">See the results</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
