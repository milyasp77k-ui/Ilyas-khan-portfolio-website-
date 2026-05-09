'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectModal from './ProjectModal';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    tag: 'Full Stack',
    title: 'Horizon Dashboard',
    description: 'A real-time analytics platform with dynamic data visualisation and role-based access control.',
    fullDescription: 'Horizon is a comprehensive data analytics suite designed for high-growth startups. It processes millions of data points in real-time to provide actionable insights through a custom-built SVG visualization engine.',
    features: ['Real-time WebSocket Data', 'Custom D3.js Charts', 'RBAC Security', 'Multi-tenant Architecture'],
    skills: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    link: '#',
    gradient: 'from-violet-600/20 to-indigo-600/10',
    glow: 'hover:shadow-violet-500/25',
    accent: 'text-violet-400',
    border: 'hover:border-violet-500/40',
  },
  {
    id: 2,
    tag: 'Backend / API',
    title: 'Nexus API Gateway',
    description: 'A high-performance REST & GraphQL gateway handling auth and request routing.',
    fullDescription: 'Nexus serves as the central nervous system for microservices, handling over 50k requests per second. It implements advanced rate-limiting and JWT-based authentication with zero-latency overhead.',
    features: ['GraphQL Mesh', 'Redis Caching', 'JWT Auth Service', 'Auto-scaling Logic'],
    skills: ['Node.js', 'Express', 'Redis', 'Docker', 'GraphQL'],
    link: '#',
    gradient: 'from-cyan-600/20 to-blue-600/10',
    glow: 'hover:shadow-cyan-500/25',
    accent: 'text-cyan-400',
    border: 'hover:border-cyan-500/40',
  },
  {
    id: 3,
    tag: 'Mobile / AI',
    title: 'Aura — AI Companion',
    description: 'A cross-platform mobile app integrating a fine-tuned LLM for productivity coaching.',
    fullDescription: 'Aura is an AI-powered life coach that lives on your phone. It uses a custom-trained Llama-3 model to analyze user habits and suggest high-impact improvements through natural conversation.',
    features: ['Offline LLM Support', 'Biometric Security', 'Cloud Syncing', 'Interactive Voice AI'],
    skills: ['React Native', 'Python', 'FastAPI', 'OpenAI', 'SQLite'],
    link: '#',
    gradient: 'from-purple-600/20 to-pink-600/10',
    glow: 'hover:shadow-purple-500/25',
    accent: 'text-purple-400',
    border: 'hover:border-purple-500/40',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<HTMLDivElement>(null);

  type ProjectType = typeof projects[0];
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project: ProjectType) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useGSAP(() => {
    // Heading fade-in
    gsap.fromTo(headingRef.current, 
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Cards staggered fade-in
    const cards = cardsRef.current?.querySelectorAll('.project-card');
    if (cards && cards.length > 0) {
      gsap.fromTo(cards,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.18,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-slate-950 px-6 py-28 sm:px-12 lg:px-24"
    >
      {/* Background ambient blobs */}
      <div
        className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 -translate-x-1/2 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 translate-x-1/2 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #0ea5e9, transparent)' }}
      />

      {/* Section heading */}
      <div ref={headingRef} className="mb-16 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
          My Work
        </p>
        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Featured{' '}
          <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-slate-400">
          A selection of projects that demonstrate my range across full-stack
          development, backend systems, and intelligent applications.
        </p>
        {/* Decorative line */}
        <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
      </div>

      {/* Cards grid */}
      <div
        ref={cardsRef}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => openModal(project)}
            className={`
              project-card group relative flex flex-col overflow-hidden rounded-2xl
              border border-white/10 bg-white/5 backdrop-blur-md
              transition-all duration-500 ease-out
              hover:scale-[1.03] hover:shadow-2xl ${project.glow} ${project.border}
              cursor-pointer
            `}
          >
            {/* Top gradient stripe */}
            <div
              className={`h-1 w-full bg-gradient-to-r ${project.gradient.replace('/20', '').replace('/10', '')} opacity-80`}
            />

            {/* Card body */}
            <div className="flex flex-1 flex-col p-7">
              {/* Tag */}
              <span
                className={`mb-4 inline-block w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest ${project.accent}`}
              >
                {project.tag}
              </span>

              {/* Title */}
              <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-violet-100">
                {project.title}
              </h3>

              {/* Description */}
              <p className="flex-1 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>

              {/* Skill pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* CTA link */}
              <a
                href={project.link}
                onClick={(e) => e.stopPropagation()}
                className={`group/link mt-7 inline-flex items-center gap-2 text-sm font-semibold ${project.accent} transition-all duration-300 hover:gap-3`}
              >
                View Project
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>

            {/* Hover glow overlay */}
            <div
              className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
            />
          </div>
        ))}
      </div>

      {/* View all link */}
      <div className="mt-16 flex justify-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-violet-500 hover:text-white hover:shadow-lg hover:shadow-violet-900/30"
        >
          View All Projects
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      )}
    </section>
  );
}
