'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
    });

    tl.from(infoRef.current?.children || [], {
      opacity: 0,
      x: -50,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out',
    })
    .from(formRef.current, {
      opacity: 0,
      x: 50,
      duration: 1,
      ease: 'power3.out',
    }, '-=0.8');
  }, { scope: sectionRef });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-slate-950 px-6 pt-20 pb-24 sm:px-12 lg:px-24 overflow-hidden border-t border-white/5 min-h-[70vh] flex items-center"
    >
      {/* Background Glow */}
      <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Left Side: Info */}
        <div ref={infoRef} className="lg:w-1/2 space-y-12">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-violet-400">Get In Touch</p>
            <h2 className="text-5xl font-black text-white sm:text-6xl mb-6">
              Let&apos;s build <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">together.</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
              Have a question or a project in mind? Reach out and let&apos;s create something extraordinary.
            </p>
          </div>

          <div className="space-y-6">
            <a 
              href="mailto:contact@ilyaskhan.me" 
              className="group flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-violet-500/30"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Email Me</p>
                <p className="text-white font-medium">contact@ilyaskhan.me</p>
              </div>
            </a>

            <a 
              href="#" 
              target="_blank"
              className="group flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-blue-500/30"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <FaLinkedinIn size={22} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">LinkedIn</p>
                <p className="text-white font-medium">linkedin.com/in/ilyas-khan</p>
              </div>
            </a>

            <a 
              href="#" 
              target="_blank"
              className="group flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-slate-300/30"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <FaGithub size={22} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Github</p>
                <p className="text-white font-medium">github.com/ilyaskhan</p>
              </div>
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:w-1/2">
          <form 
            ref={formRef}
            onSubmit={(e) => e.preventDefault()}
            className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Subject</label>
              <input 
                type="text" 
                placeholder="Project Inquiry"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Message</label>
              <textarea 
                rows={5}
                placeholder="How can I help you?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all resize-none"
              />
            </div>

            <button className="w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-violet-600/20 active:scale-[0.98] transition-all">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
