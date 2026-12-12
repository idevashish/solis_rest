import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Editorial rule draw
      gsap.fromTo(
        '.story-rule',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      // Curtain image wipe reveals
      gsap.utils.toArray<HTMLElement>('.story-curtain').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
            },
          }
        );
      });

      // Editorial copy stagger
      gsap.fromTo(
        '.story-copy',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.story-copy-group',
            start: 'top 78%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#F5EFE6] py-24 text-[#1B1410] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Masthead */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
              About Solis · Our Philosophy
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
              Crafted Slowly. <br />
              <span className="italic font-normal text-[#5E5045]">Served Warm.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5E5045] sm:text-base">
            We believe extraordinary dining begins long before the plate reaches your table—in
            mineral-rich soil, patient fermentation, and the quiet discipline of live-fire cooking.
          </p>
        </div>

        <div className="story-rule my-12 h-[1px] w-full bg-[#1B1410]/15" />

        {/* Asymmetric Food Magazine Composition */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Large Portrait Editorial Image */}
          <div className="lg:col-span-6 space-y-6">
            <div className="story-curtain overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(27,20,16,0.12)]">
              <img
                src="/images/prep-ingredients.jpg"
                alt="Fresh heirloom tomatoes, wild rosemary, flaky sea salt, garlic, and dusted sourdough flour on dark slate"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#5E5045]">
              <span>01 · Pantry &amp; Provenance</span>
              <span>Hudson Valley &amp; Heritage Mills</span>
            </div>
          </div>

          {/* Right Column: Narrative + Offset Second Image */}
          <div className="story-copy-group lg:col-span-6 lg:pt-10 space-y-8">
            <blockquote className="story-copy font-display text-2xl italic leading-snug text-[#1B1410] sm:text-3xl">
              “A great meal should never feel hurried. It should feel like stepping into someone’s
              warmest memory—where smoke, rosemary, and conversation linger in the air.”
            </blockquote>

            <p className="story-copy text-base leading-relaxed text-[#463B32]">
              Founded as an intimate neighborhood hearth, SOLIS bridges rustic European wood-fire
              technique with the vibrant comfort of artisanal American gastronomy. Every morning at
              dawn, our bakers fold 72-hour wild levain and brioche doughs while our pantry team
              receives vine-ripened tomatoes, pasture-raised dairy, and whole cuts for dry-aging.
            </p>

            <p className="story-copy text-base leading-relaxed text-[#463B32]">
              Nothing here is masked by excess. Whether it is a 90-second blistered Margherita,
              tableside Alpine Gruyère poured over hand-cut Kennebec frites, or caramelized brioche
              pain perdu, every dish is built to be shared around a table you never want to leave.
            </p>

            <div className="story-copy grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2 sm:items-center">
              <div className="story-curtain overflow-hidden rounded-2xl shadow-[0_18px_40px_rgba(27,20,16,0.1)]">
                <img
                  src="/images/artisan-pizza-board.webp"
                  alt="Artisanal wood-fired pizza on oak board with fresh cherry tomatoes and rosemary"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="space-y-3 border-l border-[#1B1410]/15 pl-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E7855]">
                  Whole-Ingredient Pledge
                </p>
                <p className="text-sm leading-relaxed text-[#5E5045]">
                  Zero artificial stabilizers. Stone-milled heritage grains, cold-pressed olive
                  oils, and seasonal produce harvested at peak ripeness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
