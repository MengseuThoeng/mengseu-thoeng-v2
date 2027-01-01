import { Header } from '@/components/Header';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Education } from '@/components/sections/Education';
import { Gallery } from '@/components/sections/Gallery';
import { Anime } from '@/components/sections/Anime';
import { TikTok } from '@/components/sections/TikTok';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Gallery />
        <Anime />
        <TikTok />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
