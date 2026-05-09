'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FaXmark, FaGithub, FaArrowUpRightFromSquare, FaCircleCheck } from 'react-icons/fa6';

interface ProjectModalProps {
  project: {
    title: string;
    fullDescription: string;
    features: string[];
    link: string;
    gradient: string;
    accent: string;
    tag: string;
    skills: string[];
  };
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Entrance animation
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(modalRef.current, 
        { scale: 0.9, opacity: 0, y: 20 }, 
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' }
      );
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6 py-10 backdrop-blur-xl bg-black/60"
      onClick={onClose}
    >
      <div 
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-full overflow-y-auto rounded-3xl border border-white/10 bg-slate-900/90 shadow-2xl shadow-violet-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors z-20"
        >
          <FaXmark className="w-5 h-5" />
        </button>

        <div className="flex flex-col lg:flex-row">
          {/* Left Side: Header/Visual */}
          <div className={`w-full lg:w-1/3 p-8 lg:p-12 bg-gradient-to-br ${project.gradient} flex flex-col justify-end min-h-[300px]`}>
            <span className={`inline-block w-fit rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-bold uppercase tracking-widest ${project.accent} mb-4`}>
              {project.tag}
            </span>
            <h2 className="text-4xl font-black text-white leading-tight mb-4">{project.title}</h2>
            <div className="flex flex-wrap gap-2">
              {project.skills.map((skill: string) => (
                <span key={skill} className="text-[10px] font-bold text-white/60 uppercase tracking-wider">{skill}</span>
              ))}
            </div>
          </div>

          {/* Right Side: Details */}
          <div className="flex-1 p-8 lg:p-12">
            <h4 className="text-sm font-bold uppercase tracking-widest text-violet-400 mb-4">Case Study</h4>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              {project.fullDescription}
            </p>

            <h4 className="text-sm font-bold uppercase tracking-widest text-violet-400 mb-4">Key Features</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {project.features.map((feature: string) => (
                <div key={feature} className="flex items-center gap-3 text-slate-400">
                  <FaCircleCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href={project.link}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-violet-600 text-white font-bold text-sm hover:bg-violet-500 transition-all shadow-lg shadow-violet-900/40"
              >
                View Live Project <FaArrowUpRightFromSquare className="w-4 h-4" />
              </a>
              <a 
                href="#"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 transition-all"
              >
                Source Code <FaGithub className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
