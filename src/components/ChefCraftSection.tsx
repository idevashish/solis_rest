import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ChefCraftSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chef"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#140F0C] py-24 text-[#F4EDE2] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Chef Portrait with Subtle Parallax */}
          <div className="lg:col-span-5">
            <div
              ref={portraitRef}
              className="relative overflow-hidden rounded-3xl border border-[rgba(201,164,107,0.25)] bg-[#1E1713] shadow-[0_28px_70px_rgba(0,0,0,0.6)] will-change-transform"
            >
              <img
                src="/images/chef-craft.jpg"
                alt="Executive chef in dark linen apron carefully plating a dish in the open-hearth kitchen"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0C]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A46B]">
                  Culinary Direction
                </p>
                <p className="mt-1 font-display text-2xl text-[#F4EDE2]">
                  Chef Matteo Vance &amp; Kitchen Team
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & Supporting Craft Details */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
                Chef’s Craft
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-[1.06] sm:text-5xl lg:text-6xl">
                Discipline in Every <span className="italic text-[#C9A46B]">Ember &amp; Fold</span>
              </h2>
            </div>

            <p className="text-base leading-relaxed text-[#D8CEC0] sm:text-lg">
              Trained in wood-fired bakeries of Emilia-Romagna and farmstead kitchens across the
              Northeast, Chef Matteo built SOLIS around a simple conviction: when you respect raw
              ingredients and live fire, you never need to overcomplicate the plate.
            </p>

            <p className="text-sm leading-relaxed text-[#B5A798] sm:text-base">
              Every service begins with tasting the day’s olive oil pressings, checking the hydration
              of our 72-hour wild levain, and calibrating the white-oak coal bed by hand. The result
              is food that feels deeply comforting yet unmistakably refined.
            </p>

            <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[rgba(244,237,226,0.12)] bg-[#1E1713]">
                <img
                  src="/images/wood-fired-margherita.webp"
                  alt="90-second blistered wood-fired Margherita pizza"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A46B]">
                    Live-Fire Baking
                  </p>
                  <p className="mt-1 text-sm text-[#D8CEC0]">
                    90 seconds at 850°F over seasoned almond &amp; white-oak logs.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[rgba(244,237,226,0.12)] bg-[#1E1713]">
                <img
                  src="/images/brioche-french-toast.webp"
                  alt="Caramelized brioche pain perdu with butter and blueberries"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A46B]">
                    Morning Viennoiserie
                  </p>
                  <p className="mt-1 text-sm text-[#D8CEC0]">
                    House-laminated brioche, cultured butter, and stone-milled flour.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
