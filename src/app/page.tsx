import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import GithubGraph from '@/components/GithubGraph';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* Floating Navbar — sits above everything */}
      <Navbar />

      <main>
        {/* ── Hero — exactly one full screen height ── */}
        <section id="home" className="h-screen">
          <Hero />
        </section>

        {/* ── Projects ── */}
        <Projects />

        {/* ── Skills ── */}
        <Skills />

        {/* ── Experience ── */}
        <Experience />

        {/* ── Activity ── */}
        <GithubGraph />

        {/* ── Contact ── */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
