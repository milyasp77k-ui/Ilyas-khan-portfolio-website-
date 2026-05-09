'use client';

import { useRef, useMemo, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    title: 'Frontend Mastery',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Backend & Data',
    skills: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Prisma'],
  },
  {
    title: 'Advanced Tech',
    skills: ['AI Integration', 'React Native', 'Docker', 'Git', 'REST APIs'],
  },
];

const robotMessages = [
  "Hi! I'm your digital guide. Scanning for bugs...",
  "I speak 12 languages. My favorite is TypeScript!",
  "Loading awesome projects... 99% complete.",
  "Did you know? I was built with GSAP magic!",
  "Need a hand? Or a robotic claw?",
  "I'm powered by coffee and clean code.",
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  
  const [msgIndex, setMsgIndex] = useState(0);
  const [showChat, setShowChat] = useState(false);

  const triggerChat = () => {
    setMsgIndex((prev) => (prev + 1) % robotMessages.length);
    setShowChat(true);
  };

  const hideChat = () => setShowChat(false);

  // Generate random stars for the background
  const stars = useMemo(() => {
    return Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2.5 + 1.2,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
    }));
  }, []);

  useGSAP(() => {
    gsap.from(cardsRef.current?.children || [], {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-[85vh] w-full bg-black px-6 pt-28 pb-0 sm:px-12 lg:px-24 overflow-hidden flex items-center"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(rgba(80,60,180,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(80,60,180,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      {/* Blinking Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animation: `star-twinkle ${star.duration}s ease-in-out infinite, star-drift 60s linear infinite`,
              animationDelay: `${star.delay}s`,
              opacity: 0.3,
            }}
          />
        ))}
      </div>

      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full flex flex-col lg:flex-row items-start gap-16">
        
        {/* Left Column: Galaxy Display */}
          {/* Galaxy — hidden on mobile to prevent overflow */}
          <div 
            className="relative hidden sm:flex w-full lg:w-1/2 justify-center items-center min-h-[450px] lg:min-h-[650px]"
            onMouseEnter={triggerChat}
            onMouseLeave={hideChat}
          >
          <div className="relative scale-75 sm:scale-90 lg:scale-100">
            {/* 7-Planet Galaxy System */}
            <div className="relative h-px w-px flex items-center justify-center">
              {/* Chat Bubble — Locked to Robot's Center */}
              <div className={`absolute -translate-y-[240px] left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 transform ${showChat ? 'opacity-100 scale-100' : 'opacity-0 scale-90 translate-y-4 pointer-events-none'}`}>
                <div className="relative px-4 py-3 rounded-2xl bg-slate-900/95 backdrop-blur-md border border-violet-500/40 shadow-[0_0_20px_rgba(139,92,246,0.4)] max-w-[220px]">
                  <p className="text-white text-sm font-bold">{robotMessages[msgIndex]}</p>
                  {/* Triangle Pointer */}
                  <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-violet-500/40" />
                </div>
              </div>

              {/* Galaxy Core */}
              <div className="absolute w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[110px] animate-pulse" />
              <div className="absolute w-40 h-40 border border-violet-500/15 rounded-full animate-[spin_25s_linear_infinite]" />
              
              {[
                { size: 14, dist: 75, speed: 15, color: 'bg-blue-400', delay: 0 },
                { size: 20, dist: 120, speed: 25, color: 'bg-purple-500', delay: 2 },
                { size: 12, dist: 165, speed: 18, color: 'bg-cyan-300', delay: 4 },
                { size: 24, dist: 220, speed: 35, color: 'bg-indigo-400', delay: 1 },
                { size: 18, dist: 280, speed: 28, color: 'bg-pink-500', delay: 5 },
                { size: 16, dist: 340, speed: 40, color: 'bg-orange-400', delay: 3 },
                { size: 22, dist: 400, speed: 45, color: 'bg-emerald-400', delay: 6 },
              ].map((p, i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    width: p.dist * 2,
                    height: p.dist * 2,
                    border: '1px solid rgba(139, 92, 246, 0.08)',
                    borderRadius: '50%',
                    animation: `spin ${p.speed}s linear infinite`,
                    animationDelay: `-${p.delay}s`
                  }}
                >
                  <div
                    className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${p.color} shadow-[0_0_12px_rgba(255,255,255,0.5)]`}
                    style={{ width: p.size, height: p.size }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="w-full lg:w-1/2">
          {/* Expertise Text */}
          <div className="mb-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-violet-400">Expertise</p>
            <h2 className="text-4xl font-black text-white sm:text-5xl mb-6">
              My Technical <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Skills</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              I build high-performance web applications using modern technologies. From responsive frontend interfaces to robust backend systems and innovative mobile solutions.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 hover:bg-violet-500/20 hover:border-violet-500/60 hover:text-white cursor-default">AI Systems</span>
              <span className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 hover:bg-blue-500/20 hover:border-blue-500/60 hover:text-white cursor-default">Blockchain</span>
              <span className="px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 hover:bg-emerald-500/20 hover:border-emerald-500/60 hover:text-white cursor-default">Cloud Platforms</span>
            </div>
          </div>

          {/* Dancing Robot (Right below the expertise text) */}
          <div className="mt-[5%] lg:ml-16 mb-20 flex justify-center lg:justify-start">
            <div className="relative inline-flex flex-col items-center">
              {/* Shadow */}
              <div className="absolute bottom-0 w-24 h-4 bg-violet-900/40 blur-md rounded-full" />
              
            <svg className="robot-wrap" width="200" height="320" viewBox="-20 -20 200 320" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="bodyGrad" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#31314d"/><stop offset="100%" stopColor="#0a0a14"/>
                </radialGradient>
                <radialGradient id="headGrad" cx="30%" cy="25%" r="70%">
                  <stop offset="0%" stopColor="#3b3b5c"/><stop offset="100%" stopColor="#080812"/>
                </radialGradient>
                <linearGradient id="legGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1a1a2e"/><stop offset="50%" stopColor="#2a2a4a"/><stop offset="100%" stopColor="#1a1a2e"/>
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <g className="robot-body-group">
                {/* HEAD (Double-grouped for stability) */}
                <g transform="translate(80,8)">
                  <g className="robot-head">
                    <g transform="translate(-80,0)">
                      <rect x="42" y="12" width="76" height="62" rx="14" fill="url(#headGrad)" stroke="#4c4c82" strokeWidth="1.5"/>
                      <rect x="45" y="15" width="70" height="20" rx="10" fill="white" fillOpacity="0.03"/>
                      <rect x="64" y="70" width="32" height="15" rx="2" fill="#1c1c2e" stroke="#33334d" strokeWidth="1"/>
                      <rect x="50" y="24" width="60" height="34" rx="10" fill="#05050f" stroke="#2a2a4d" strokeWidth="1.5"/>
                      <g className="eye-blink">
                        <ellipse cx="65" cy="41" rx="6" ry="5" fill="#7c3aed" filter="url(#glow)" className="glow-el"/>
                        <ellipse cx="65" cy="41" rx="2" ry="1.5" fill="white"/>
                        <ellipse cx="95" cy="41" rx="6" ry="5" fill="#7c3aed" filter="url(#glow)" className="glow-el"/>
                        <ellipse cx="95" cy="41" rx="2" ry="1.5" fill="white"/>
                      </g>
                      <rect x="62" y="62" width="36" height="2" rx="1" fill="#7c3aed" fillOpacity="0.4"/>
                    </g>
                  </g>
                </g>

                {/* TORSO */}
                <rect x="35" y="85" width="90" height="95" rx="15" fill="url(#bodyGrad)" stroke="#3f3f66" strokeWidth="1.8"/>
                <rect x="40" y="90" width="80" height="25" rx="10" fill="white" fillOpacity="0.03"/>
                <circle cx="80" cy="120" r="18" fill="#080812" stroke="#2a2a4d" strokeWidth="1.5"/>
                <circle cx="80" cy="120" r="8" fill="#7c3aed" filter="url(#glow)" className="glow-el"/>
                <path d="M70 120h20M80 110v20" stroke="#7c3aed" strokeWidth="0.5" strokeOpacity="0.5"/>
                
                {/* ARMS + HANDS (Double-grouped for stability) */}
                <g transform="translate(35,100)">
                  <g className="arm-left">
                    <rect x="-12" y="0" width="18" height="55" rx="9" fill="url(#bodyGrad)" stroke="#3f3f66" strokeWidth="1.2"/>
                    <path d="M-12 55 q-5 10 5 15 q10 -5 5 -15" fill="#1c1c2e" stroke="#3f3f66" strokeWidth="1"/>
                  </g>
                </g>
                <g transform="translate(125,100)">
                  <g className="arm-right">
                    <rect x="-6" y="0" width="18" height="55" rx="9" fill="url(#bodyGrad)" stroke="#3f3f66" strokeWidth="1.2"/>
                    <path d="M12 55 q5 10 -5 15 q-10 -5 -5 -15" fill="#1c1c2e" stroke="#3f3f66" strokeWidth="1"/>
                  </g>
                </g>

                {/* LEGS */}
                <g transform="translate(55,180)">
                  <g className="leg-left">
                    <rect x="-16" y="0" width="30" height="60" rx="10" fill="url(#legGrad)" stroke="#36365c" strokeWidth="1.5"/>
                    <rect x="-12" y="5" width="4" height="40" rx="2" fill="white" fillOpacity="0.05"/>
                  </g>
                </g>
                <g transform="translate(105,180)">
                  <g className="leg-right">
                    <rect x="-14" y="0" width="30" height="60" rx="10" fill="url(#legGrad)" stroke="#36365c" strokeWidth="1.5"/>
                    <rect x="10" y="5" width="4" height="40" rx="2" fill="white" fillOpacity="0.05"/>
                  </g>
                </g>
              </g>
            </svg>
            </div>
          </div>

          {/* Skill Cards Grid */}
          <div ref={cardsRef} className="grid gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30 hover:bg-white/[0.07]"
              >
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-white mb-4 transition-colors group-hover:text-violet-400">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span 
                        key={skill} 
                        className="rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 border border-white/5 group-hover:border-violet-500/20 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Accent glow on hover */}
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-violet-600/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
