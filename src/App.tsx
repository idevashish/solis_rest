import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { CulinaryTimelineSection } from './components/CulinaryTimelineSection';
import { AtmosphereSection } from './components/AtmosphereSection';
import { MenuSection } from './components/MenuSection';
import { ChefCraftSection } from './components/ChefCraftSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ReservationSection } from './components/ReservationSection';
import { ContactFooterSection } from './components/ContactFooterSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#140F0C] text-[#F4EDE2]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#C85A32] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#F4EDE2]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <StorySection />
        <SignatureDishesSection />
        <CulinaryTimelineSection />
        <AtmosphereSection />
        <MenuSection />
        <ChefCraftSection />
        <TestimonialsSection />
        <ReservationSection />
      </main>

      <ContactFooterSection />
    </div>
  );
}

export default App;
