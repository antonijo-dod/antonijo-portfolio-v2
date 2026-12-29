import Hero from '@/components/sections/Hero';
import SelectedWork from '@/components/sections/SelectedWork';
import Experience from '@/components/sections/Experience';
import Capabilities from '@/components/sections/Capabilities';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <SelectedWork />
      <Experience />
      <Capabilities />
      <Contact />
    </main>
  );
}
