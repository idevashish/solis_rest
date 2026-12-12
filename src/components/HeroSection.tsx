import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const dishWrapRef = useRef<HTMLDivElement>(null);
  const dishImgRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Staggered entrance choreography
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-reveal-item',
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, stagger: 0.13 }
      );

      if (dishWrapRef.current && dishImgRef.current) {
        tl.fromTo(
          dishWrapRef.current,
          { clipPath: 'inset(14% 8% 14% 8% round 1.5rem)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0% round 1.5rem)', opacity: 1, duration: 1.2 },
          0.15
        );
        tl.fromTo(
          dishImgRef.current,
          { scale: 1.16 },
          { scale: 1.0, duration: 1.4 },
          0.15
        );
      }

      // Multi-layer scroll parallax (background, dish subject, atmospheric glow, foreground text)
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (dishWrapRef.current) {
        gsap.to(dishWrapRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (glowRef.current) {
        gsap.to(glowRef.current, {
          y: -80,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (textGroupRef.current) {
        gsap.to(textGroupRef.current, {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#140F0C] pt-28 pb-16 lg:pt-32 lg:pb-24 flex items-center"
    >
      {/* Layer 1: Dining Room Atmospheric Background */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute -inset-y-16 inset-x-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src="/images/dining-atmosphere.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#140F0C] via-[#140F0C]/82 to-[#140F0C]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#140F0C] via-transparent to-[#140F0C]/70" />
      </div>

      {/* Layer 2: Warm Hearth Ambient Lighting */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[22%] z-0 h-[420px] w-[420px] rounded-full bg-[#C85A32]/20 blur-[120px] will-change-transform"
      />
      <div className="pointer-events-none absolute inset-0 z-0 film-grain opacity-40" aria-hidden="true" />

      {/* Layer 3 & 4: Foreground Typography + Plated Subject */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div ref={textGroupRef} className="lg:col-span-7 space-y-7 will-change-transform">
          <div className="hero-reveal-item inline-flex items-center gap-3 rounded-full border border-[rgba(201,164,107,0.3)] bg-[#1E1713]/75 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C85A32]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C9A46B]">
              Solis · Hearth, Craft &amp; Table
            </span>
          </div>

          <h1 className="hero-reveal-item font-display text-5xl font-medium leading-[0.98] tracking-[-0.015em] text-[#F4EDE2] sm:text-6xl lg:text-[5.25rem]">
            An Experience <br className="hidden sm:inline" />
            <span className="italic font-normal text-[#C9A46B]">Beyond</span> the Plate.
          </h1>

          <p className="hero-reveal-item max-w-xl text-base leading-relaxed text-[#D8CEC0] sm:text-lg">
            Where exceptional ingredients, culinary artistry, and unforgettable moments come
            together. Step into an intimate open-hearth dining room shaped by white-oak embers,
            72-hour fermentation, and unhurried hospitality.
          </p>

          <div className="hero-reveal-item flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full bg-[#C85A32] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4EDE2] shadow-[0_14px_34px_rgba(200,90,50,0.32)] transition-all duration-300 hover:bg-[#DF6C42] hover:-translate-y-0.5"
            >
              Explore Our Menu
            </a>
            <a
              href="#reserve"
              className="inline-flex items-center justify-center rounded-full border border-[rgba(244,237,226,0.3)] bg-[#1E1713]/60 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4EDE2] backdrop-blur-sm transition-all duration-300 hover:border-[#C9A46B] hover:bg-[#241C17]"
            >
              Reserve Your Table
            </a>
          </div>

          <div className="hero-reveal-item grid grid-cols-3 gap-6 border-t border-[rgba(244,237,226,0.12)] pt-6 max-w-lg">
            <div>
              <p className="font-display text-2xl text-[#F4EDE2]">850°F</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#B5A798]">
                White-Oak Hearth
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-[#F4EDE2]">72 Hours</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#B5A798]">
                Wild Levain Dough
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-[#F4EDE2]">40-Day</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#B5A798]">
                Dry-Aged Cuts
              </p>
            </div>
          </div>
        </div>

        {/* Dimensional Plated Signature Dish Subject */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={dishWrapRef}
            className="relative w-full max-w-[440px] aspect-[4/5] overflow-hidden rounded-3xl border border-[rgba(201,164,107,0.28)] shadow-[0_32px_80px_rgba(0,0,0,0.65)] will-change-transform"
          >
            <img
              ref={dishImgRef}
              src="/images/hearth-brioche-burger.webp"
              alt="Hearth-seared dry-aged brioche burger with melted aged cheddar and heirloom tomato in warm restaurant lighting"
              className="h-full w-full object-cover object-center will-change-transform"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0C]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C9A46B]">
                  Signature from the Hearth
                </p>
                <p className="font-display text-xl text-[#F4EDE2]">
                  40-Day Dry-Aged Brioche
                </p>
              </div>
              <span className="rounded-full border border-[rgba(244,237,226,0.2)] bg-[#140F0C]/75 px-3 py-1 text-xs font-medium text-[#F4EDE2] backdrop-blur-sm">
                $28
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
