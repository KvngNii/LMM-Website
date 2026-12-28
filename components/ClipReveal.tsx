"use client";
import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Image frame that opens from an inset clip while the picture settles from a slight zoom.
 * `onLoad` plays straight away (hero); otherwise it plays once when the frame scrolls into view.
 */
export default function ClipReveal({ children, className = "", onLoad = false }: { children: React.ReactNode; className?: string; onLoad?: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = frame.current;
    if (!el || !inner.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const scrollTrigger = onLoad ? undefined : { trigger: el, start: "top 88%", once: true };
      gsap.fromTo(el, { clipPath: "inset(14% 14% 14% 14% round 4px)" }, { clipPath: "inset(0% 0% 0% 0% round 4px)", duration: 1.4, ease: "power3.out", delay: onLoad ? 0.2 : 0, scrollTrigger });
      gsap.fromTo(inner.current, { scale: 1.2 }, { scale: 1, duration: 1.7, ease: "power3.out", delay: onLoad ? 0.2 : 0, scrollTrigger });
    }, el);
    return () => ctx.revert();
  }, [onLoad]);

  return (
    <div ref={frame} className={`overflow-hidden rounded-[4px] ${className}`}>
      <div ref={inner} className="h-full w-full">{children}</div>
    </div>
  );
}
