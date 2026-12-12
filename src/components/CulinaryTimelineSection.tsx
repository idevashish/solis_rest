import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_STAGES } from '../data/restaurantData';

gsap.registerPlugin(ScrollTrigger);

export function CulinaryTimelineSection() {
  const containerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop only: pinned scroll-scrubbed storytelling timeline (never pin on mobile!)
    mm.add('(min-width: 1024px)', () => {
      if (!triggerRef.current) return;

      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: `+=${TIMELINE_STAGES.length * 420}`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const idx = Math.min(
            TIMELINE_STAGES.length - 1,
            Math.floor(self.progress * TIMELINE_STAGES.length)
          );
          setActiveStage(idx);
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="relative bg-[#1A1310] text-[#F4EDE2] border-y border-[rgba(244,237,226,0.08)]"
    >
      {/* Desktop Pinned Experience */}
      <div
        ref={triggerRef}
        className="hidden lg:flex min-h-screen w-full items-center py-20"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-12 px-12">
          {/* Left: Narrative Timeline Controls */}
          <div className="col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
                From Pantry to Table
              </p>
              <h2 className="mt-2 font-display text-5xl font-medium leading-[1.06]">
                A Day Inside <span className="italic text-[#C9A46B]">the Kitchen</span>
              </h2>
            </div>

            <div className="space-y-3 pt-2" role="tablist" aria-label="Culinary creation stages">
              {TIMELINE_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStage(idx)}
                    className={`w-full text-left rounded-2xl border px-5 py-4 transition-all duration-300 ${
                      isActive
                        ? 'border-[#C9A46B]/60 bg-[#241C17] shadow-lg'
                        : 'border-transparent bg-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
                      <span className={isActive ? 'text-[#C85A32] font-semibold' : 'text-[#B5A798]'}>
                        {stage.step} · {stage.caption}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-2xl text-[#F4EDE2]">{stage.title}</p>
                    {isActive && (
                      <p className="mt-2 text-sm leading-relaxed text-[#D8CEC0]">{stage.detail}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Crossfading Visual Stage */}
          <div className="col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-[rgba(201,164,107,0.22)] bg-[#140F0C] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
              {TIMELINE_STAGES.map((stage, idx) => (
                <img
                  key={stage.step}
                  src={stage.image}
                  alt={stage.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    idx === activeStage
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0C]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#C9A46B]">
                    {TIMELINE_STAGES[activeStage].caption}
                  </p>
                  <p className="mt-1 font-display text-3xl text-[#F4EDE2]">
                    {TIMELINE_STAGES[activeStage].title}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {TIMELINE_STAGES.map((s, idx) => (
                    <span
                      key={s.step}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeStage ? 'w-8 bg-[#C85A32]' : 'w-2 bg-[#F4EDE2]/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Experience: Unpinned Vertical Editorial Cards (Touch-Friendly) */}
      <div className="lg:hidden mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
          From Pantry to Table
        </p>
        <h2 className="mt-2 font-display text-4xl font-medium leading-[1.06]">
          A Day Inside <span className="italic text-[#C9A46B]">the Kitchen</span>
        </h2>

        <div className="mt-10 space-y-10">
          {TIMELINE_STAGES.map((stage) => (
            <article
              key={stage.step}
              className="overflow-hidden rounded-3xl border border-[rgba(244,237,226,0.12)] bg-[#140F0C]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={stage.image}
                  alt={stage.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C85A32]">
                  {stage.step} · {stage.caption}
                </p>
                <h3 className="mt-1.5 font-display text-2xl text-[#F4EDE2]">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B5A798]">{stage.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
