"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap, prefersReducedMotion } from "@/lib/gsap";
import Reveal from "./Reveal";

/** Full screen image that opens from an inset frame as it scrolls in (clip path, scale 1.21 to 1, drift -10% to 0). */
export default function FullReveal() {
  const sec = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const section = sec.current;
    // The ivory behind the frame is only needed while the image is still opening from its inset. Once it is fully open
    // (or with reduced motion, where it never insets) the background is charcoal, so no light pixels can show at the seam.
    const charcoal = "var(--color-charcoal)";
    if (prefersReducedMotion()) { if (section) section.style.backgroundColor = charcoal; return; }
    const ctx = gsap.context(() => {
      const open = (self: ScrollTrigger) => { if (section) section.style.backgroundColor = self.progress >= 0.999 ? charcoal : ""; };
      const st = { trigger: section, start: "top 85%", end: "top 5%", scrub: true, onUpdate: open, onRefresh: open };
      gsap.fromTo(frame.current, { clipPath: "inset(14% 24% 14% 24% round 4px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: st });
      gsap.fromTo(img.current, { scale: 1.21, yPercent: -10 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: st });
    }, sec);
    return () => { ctx.revert(); if (section) section.style.backgroundColor = ""; };
  }, []);

  return (
    <section ref={sec} data-nav="dark" className="relative h-[100svh] min-h-[560px] bg-ivory">
      <div ref={frame} className="absolute inset-0 overflow-hidden bg-charcoal">
        <div ref={img} className="absolute inset-0 will-change-transform">
          <Image src="/work/africa-3d-restaurant.webp" alt="3D rendering of the One Africa project in Ghana, produced by LMM for Repaired Nations." fill sizes="100vw" className="object-cover" />
          {/* Inside the image layer so the photo and its darkening round to the same pixels. As a separate layer its last
              pixel row could fall short of the photo on scaled displays and leave a thin light line at the bottom. */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/10" />
        </div>
        {/* Guard row: the photo is already near charcoal here, so this is invisible, but it stops any stray light pixel at the seam. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-charcoal" />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-12 text-ivory md:px-8 md:pb-16">
          <Reveal as="h2" className="display-lg max-w-[14ch]">
            Born to create, <span className="serif text-orange">built to evolve.</span>
          </Reveal>
          <Reveal as="p" className="body-lg mt-6 max-w-[44ch] text-ivory/85">
            A brand is a living story. We shape it with you, then keep it moving as the business grows.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
