'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountainRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lightningRef = useRef<HTMLDivElement>(null);

  // ── Thunderstorm Lightning Effect ──────────────────────────────────────────
  useGSAP(() => {
    const triggerLightning = () => {
      // Move lightning to a random spot near the mountain peaks
      gsap.set(lightningRef.current, {
        left: `${gsap.utils.random(20, 80)}%`,
        top: `${gsap.utils.random(20, 45)}%`,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.delayedCall(0.03, triggerLightning);
        },
      });

      tl.to(lightningRef.current, { opacity: 0.6, duration: 0.02 })
        .to(lightningRef.current, { opacity: 0, duration: 0.02 });
    };

    // Initial delay before first flash
    gsap.delayedCall(0.5, triggerLightning);
  }, { scope: containerRef });

  // ── GSAP ScrollTrigger parallax ────────────────────────────────────────────
  useGSAP(() => {
    const ease = 'none';

    // Mountain moves at medium speed
    gsap.to(mountainRef.current, {
      y: '-30%',
      ease,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
        invalidateOnRefresh: true,
      },
    });

    // Text fades and rises
    gsap.fromTo(textRef.current, 
      { opacity: 1, y: '0%' },
      {
        y: '-60%',
        opacity: 0,
        ease,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '40% top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );
  }, { scope: containerRef });

  // ── Entrance animation ──────────────────────────────────────────────────────
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(mountainRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.8 }, 0.3)
      .fromTo(textRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.4 }, 0.8);
  }, { scope: containerRef });

  // ── Mouse-move 3D parallax ──────────────────────────────────────────────────
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth: W, innerHeight: H } = window;
      const nx = (e.clientX / W - 0.5) * 2;
      const ny = (e.clientY / H - 0.5) * 2;

      gsap.to(mountainRef.current, { x: nx * 22, y: ny * 14, duration: 1.4, ease: 'power2.out' });
      gsap.to(textRef.current, { x: nx * 10, y: ny * 6, duration: 1.8, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      id="home"
      ref={containerRef}
      className="relative h-full w-full overflow-hidden bg-slate-950"
      aria-label="Hero section"
    >
      {/* ── Layer 0: Radial gradient vignette ──────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(109,40,217,0.18) 0%, transparent 70%), radial-gradient(ellipse 100% 80% at 50% 0%, rgba(15,23,42,0.9) 0%, transparent 60%)',
        }}
      />

      {/* ── Layer 4: Localized Lightning Strikes ───────────────────────── */}
      <div
        ref={lightningRef}
        className="pointer-events-none absolute left-1/2 top-1/4 z-[30] h-64 w-64 -translate-x-1/2 -translate-y-1/2 opacity-0"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(167,139,250,0.5) 40%, transparent 70%)',
          mixBlendMode: 'screen',
          filter: 'blur(10px)',
        }}
      />

      {/* ── Layer 2: Mountain (middle) ──────────────────────────────────── */}
      <div
        ref={mountainRef}
        className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center scale-125"
      >
        <Image src="/mountain.png" alt="Snow-capped mountain" fill priority className="object-cover object-bottom" sizes="100vw" />
      </div>

      {/* ── Layer 3: Text content ───────────────────────────────────────── */}
      <div
        ref={textRef}
        className="absolute inset-0 z-40 flex flex-col items-start justify-center px-8 sm:px-16 lg:px-28"
      >
        {/* Eyebrow */}
        <p className="mb-4 text-[10px] font-black uppercase tracking-[0.6em] text-violet-400 sm:text-xs">
          Software Engineer
        </p>

        {/* Name */}
        <h1 className="text-left text-5xl font-black leading-[0.8] tracking-tighter text-white sm:text-7xl lg:text-8xl">
          ILYAS
          <br />
          <span className="inline-block pl-6 sm:pl-10 lg:pl-14 bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
            KHAN
          </span>
        </h1>

        {/* Tagline */}
        <p className="mt-8 max-w-[280px] text-left text-sm font-medium leading-relaxed text-slate-300 sm:max-w-md sm:text-lg">
          Crafting high-performance digital experiences at the intersection of
          design and engineering.
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:gap-6">
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-violet-600 px-10 py-4 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg shadow-violet-900/50 transition-all duration-300 hover:bg-violet-500"
          >
            Explore Projects
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-10 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-300 backdrop-blur-sm transition-all duration-300 hover:border-violet-500 hover:text-white"
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* ── Scroll indicator ───────────────────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 z-40 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs tracking-widest text-slate-500 uppercase">Scroll</span>
        <div className="h-10 w-px animate-bounce bg-gradient-to-b from-violet-500 to-transparent" />
      </div>

      {/* ── Bottom fog gradient ─────────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-50 h-40"
        style={{
          background: 'linear-gradient(to top, #020617 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
