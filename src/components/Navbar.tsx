'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useScroll } from './SmoothScrollProvider';

const navLinks = [
  { label: 'Home',       href: '#home'       },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact'    },
];

export default function Navbar() {
  const { lenis } = useScroll();
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const laserRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Laser Hover Logic ──────────────────────────────────────────────────────
  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!laserRef.current) return;
    const { offsetLeft, offsetWidth } = e.currentTarget;

    gsap.to(laserRef.current, {
      left: offsetLeft,
      width: offsetWidth,
      opacity: 1,
      duration: 0.4,
      ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    if (!laserRef.current) return;
    gsap.to(laserRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power3.inOut'
    });
  };

  // ── Entrance animation ────────────────────────────────────────────────────
  useGSAP(() => {
    gsap.set(navRef.current, { y: -100, opacity: 0 });
    gsap.to(navRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: 'power4.out',
      delay: 0.5,
    });
  }, { scope: navRef });

  // ── Scroll detection ──────────────────────────────────────────────────────
  useEffect(() => {
    const sections = ['home', 'projects', 'skills', 'experience', 'contact'];
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        // Check if the section is roughly in view
        if (top <= 150 && bottom > 150) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Smooth scroll ─────────────────────────────────────────────────────────
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (lenis) {
      lenis.scrollTo(href, { offset: -70, duration: 1.5 });
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      ref={navRef}
      className={`
        fixed top-0 left-0 right-0 z-[1000]
        transition-all duration-500 ease-in-out
        ${scrolled || isOpen
          ? 'bg-slate-950/95 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-transparent py-5'}
      `}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10">
        {/* Logo */}
        <a href="#home" onClick={(e) => handleClick(e, '#home')} className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-black text-white shadow-lg shadow-violet-900/50 transition-transform duration-300 group-hover:scale-110">
            IK
          </span>
          <span className="text-sm font-bold tracking-tighter text-white uppercase">Ilyas Khan</span>
        </a>

        {/* Desktop Links */}
        <div 
          ref={containerRef}
          className="hidden relative items-center gap-2 rounded-full border border-white/5 bg-white/5 p-1 backdrop-blur-sm sm:flex"
          onMouseLeave={handleMouseLeave}
        >
          {/* Glowing Laser Underline */}
          <div 
            ref={laserRef}
            className="absolute bottom-1 h-[2px] bg-gradient-to-r from-violet-600 to-indigo-400 opacity-0 pointer-events-none rounded-full"
            style={{ 
              boxShadow: '0 0 12px rgba(139, 92, 246, 0.8), 0 0 4px rgba(139, 92, 246, 1)' 
            }}
          />

          {navLinks.map(({ label, href }) => {
            const isActive = active === href.replace('#', '');
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleClick(e, href)}
                onMouseEnter={handleMouseEnter}
                className={`relative px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 rounded-full ${isActive ? 'text-white' : 'text-slate-500 hover:text-white'}`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-violet-600/10 ring-1 ring-violet-500/20 pointer-events-none" />
                )}
                <span className="relative">{label}</span>
              </a>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 sm:hidden"
        >
          <div className={`h-0.5 w-5 bg-white transition-all ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <div className={`h-0.5 w-5 bg-white transition-all ${isOpen ? 'opacity-0' : ''}`} />
          <div className={`h-0.5 w-5 bg-white transition-all ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>

        {/* Desktop CTA */}
        <a href="#contact" onClick={(e) => handleClick(e, '#contact')} className="hidden items-center rounded-full bg-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest text-black transition-all duration-300 hover:bg-violet-500 hover:text-white sm:inline-flex">
          Let&apos;s Talk
        </a>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`absolute left-0 top-full w-full border-b border-white/10 bg-slate-950/98 px-6 py-10 transition-all duration-500 sm:hidden ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col gap-6">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => handleClick(e, href)}
              className="text-2xl font-black uppercase tracking-tighter text-white hover:text-violet-500"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleClick(e, '#contact')}
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-violet-600 py-4 text-xs font-bold uppercase tracking-widest text-white"
          >
            Hire Me Now
          </a>
        </div>
      </div>
    </header>
  );
}
