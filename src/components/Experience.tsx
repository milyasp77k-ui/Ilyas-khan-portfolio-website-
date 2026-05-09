'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    year: '2024 — Present',
    role: 'Senior Software Engineer',
    company: 'TechFlow Systems',
    description: 'Leading the development of high-performance AI integration layers and cloud-native microservices for enterprise clients.',
  },
  {
    year: '2022 — 2024',
    role: 'Full Stack Developer',
    company: 'Quantum Innovations',
    description: 'Developed and optimized complex web applications using Next.js and Node.js, focusing on scalability and user experience.',
  },
  {
    year: '2020 — 2022',
    role: 'Junior Web Developer',
    company: 'NexGen Digital',
    description: 'Built responsive frontend interfaces and contributed to backend API development using modern JavaScript frameworks.',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Animate the vertical line height
    gsap.fromTo(lineRef.current, 
      { height: 0 },
      {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 60%',
          scrub: 1,
        }
      }
    );

    // Animate individual items
    const items = gsap.utils.toArray('.exp-item') as HTMLElement[];
    items.forEach((item) => {
      gsap.from(item, {
        opacity: 0,
        x: item.classList.contains('item-left') ? -50 : 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      });
    });
  }, { scope: sectionRef });

  return (
    <section 
      id="experience" 
      ref={sectionRef} 
      className="relative w-full bg-black px-6 py-24 sm:px-12 lg:px-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-violet-400">Journey</p>
          <h2 className="text-4xl font-black text-white sm:text-5xl lg:text-6xl">
            My <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Experience</span>
          </h2>
        </div>

        <div className="relative mt-12">
          {/* Vertical Line — hidden on mobile, shown on md+ */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-full bg-white/5" />
          <div 
            ref={lineRef}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-violet-500 via-indigo-500 to-transparent shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10"
          />

          {/* Mobile: single column with left border line */}
          <div className="md:hidden space-y-8 border-l-2 border-white/10 pl-6">
            {experienceData.map((item, index) => (
              <div key={index} className="exp-item item-left relative">
                {/* Dot */}
                <div className="absolute -left-[33px] top-5 w-4 h-4 rounded-full bg-slate-900 border-2 border-violet-500/40 z-20" />
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm">
                  <p className="text-violet-400 font-bold text-sm mb-1">{item.year}</p>
                  <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                  <p className="text-slate-500 font-medium mb-3">{item.company}</p>
                  <p className="text-slate-400 leading-relaxed text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: alternating left/right */}
          <div className="hidden md:block space-y-24">
            {experienceData.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div 
                  key={index} 
                  className={`exp-item relative flex items-center justify-between w-full ${isLeft ? 'flex-row' : 'flex-row-reverse'} item-${isLeft ? 'left' : 'right'}`}
                >
                  {/* Content Card */}
                  <div className="w-[45%] group">
                    <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all hover:bg-white/[0.05] hover:border-violet-500/30 group-hover:shadow-2xl group-hover:shadow-violet-500/10">
                      <p className="text-violet-400 font-bold text-sm mb-2">{item.year}</p>
                      <h3 className="text-2xl font-bold text-white mb-1">{item.role}</h3>
                      <p className="text-slate-500 font-medium mb-4">{item.company}</p>
                      <p className="text-slate-400 leading-relaxed text-sm">{item.description}</p>
                    </div>
                  </div>

                  {/* Central Node */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-900 border-2 border-white/20 z-20 transition-all duration-500 group-hover:border-violet-500 group-hover:scale-125">
                    <div className="absolute inset-0 rounded-full bg-violet-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity" />
                  </div>

                  {/* Spacer for the other side */}
                  <div className="w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
