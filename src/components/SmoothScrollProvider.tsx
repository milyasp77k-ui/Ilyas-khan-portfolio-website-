'use client';

import React, { createContext, useContext, useEffect, useRef, useState, Suspense } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { usePathname, useSearchParams } from 'next/navigation';

const ScrollContext = createContext<{ lenis: Lenis | null }>({ lenis: null });
export const useScroll = () => useContext(ScrollContext);

function ScrollHandler({ children, lenisRef }: { children: React.ReactNode, lenisRef: React.MutableRefObject<Lenis | null> }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, [pathname, searchParams, lenisRef]);

  return <>{children}</>;
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    // Sync ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update);

    const onRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onRaf);

    gsap.ticker.lagSmoothing(0);

    // Ensure we start at the top on refresh
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });

    // Force a refresh after a small delay to catch all layout positions
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timeout);
      gsap.ticker.remove(onRaf);
      lenis.destroy();
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ lenis: lenisInstance }}>
      <Suspense fallback={null}>
        <ScrollHandler lenisRef={lenisRef}>
          {children}
        </ScrollHandler>
      </Suspense>
    </ScrollContext.Provider>
  );
}
