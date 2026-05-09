'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const spiderRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [isOverText, setIsOverText] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const moveTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const spider = spiderRef.current;
    if (!spider) return;

    const moveCursor = (e: MouseEvent) => {
      // Calculate rotation based on movement relative to spider's current pos
      const rect = spider.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      gsap.to(spider, {
        x: e.clientX,
        y: e.clientY,
        rotation: angle + 90, // Adjust for SVG orientation
        duration: 0.5, // Smooth follow delay
        ease: 'power2.out',
      });

      // Handle scuttle state
      setIsMoving(true);
      if (moveTimeout.current) clearTimeout(moveTimeout.current);
      moveTimeout.current = setTimeout(() => setIsMoving(false), 150);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check for interactive elements (links, buttons, etc.)
      const isInteractive = target.closest('a, button, .project-card, input, textarea');
      setIsActive(!!isInteractive);

      // Check for text elements (headings, paragraphs, spans, etc.)
      const isText = target.closest('p, h1, h2, h3, h4, h5, h6, span, li');
      setIsOverText(!!isText && !isInteractive); // Only fade if it's text but not a button/link
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div 
      ref={spiderRef}
      className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[9999] hidden lg:block ${isMoving ? 'is-moving' : ''}`}
      style={{ 
        opacity: isOverText ? 0.15 : 1,
        transition: 'opacity 0.4s ease'
      }}
    >
      <div className={`cursor-spider ${isActive ? 'active' : ''}`}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Spider Body */}
          <ellipse cx="50" cy="50" rx="12" ry="18" fill="#7c3aed" fillOpacity="0.9" />
          <ellipse cx="50" cy="50" rx="6" ry="10" fill="#fff" fillOpacity="0.3" />
          
          {/* Head */}
          <circle cx="50" cy="30" r="8" fill="#5b21b6" />
          <circle cx="47" cy="28" r="2" fill="#fff" />
          <circle cx="53" cy="28" r="2" fill="#fff" />

          {/* Left Legs */}
          <g className="spider-leg-left">
            <path d="M40 40 L15 20" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
            <path d="M38 50 L10 50" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
            <path d="M40 60 L15 80" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
            <path d="M42 70 L25 95" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Right Legs */}
          <g className="spider-leg-right">
            <path d="M60 40 L85 20" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
            <path d="M62 50 L90 50" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
            <path d="M60 60 L85 80" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
            <path d="M58 70 L75 95" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
