import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ASSEMBLY_LAYERS, SIGNATURE_DISHES, type SignatureDish } from '../data/restaurantData';

function TiltDishCard({ dish, index }: { dish: SignatureDish; index: number }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, imgX: 0, imgY: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 7,
      rotateY: x * 7,
      imgX: -x * 14,
      imgY: -y * 14,
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, imgX: 0, imgY: 0 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: hovered ? 'transform 0.12s ease-out' : 'transform 0.55s ease-out',
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[rgba(244,237,226,0.12)] bg-[#1E1713] shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#140F0C]">
        <img
          src={dish.image}
          alt={dish.alt}
          loading="lazy"
          style={{
            transform: `scale(${hovered ? 1.07 : 1.01}) translate3d(${tilt.imgX}px, ${tilt.imgY}px, 0)`,
            transition: hovered ? 'transform 0.18s ease-out' : 'transform 0.65s ease-out',
          }}
          className="h-full w-full object-cover will-change-transform"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1713] via-transparent to-transparent opacity-80" />
        <div className="absolute top-4 right-4 rounded-full border border-[rgba(244,237,226,0.2)] bg-[#140F0C]/80 px-3.5 py-1.5 text-sm font-medium text-[#C9A46B] backdrop-blur-sm">
          {dish.price}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C85A32]">
            {dish.subtitle}
          </p>
          <h3 className="mt-2 font-display text-2xl font-medium text-[#F4EDE2] sm:text-3xl">
            {dish.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#B5A798]">{dish.description}</p>

          {/* Staggered Ingredients */}
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Ingredients in ${dish.name}`}>
            {dish.ingredients.map((ing, i) => (
              <motion.li
                key={ing}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
                className="rounded-full border border-[rgba(244,237,226,0.12)] bg-[#140F0C]/70 px-3 py-1 text-[11px] text-[#D8CEC0]"
              >
                {ing}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[rgba(244,237,226,0.1)] pt-4 text-xs text-[#C9A46B]">
          <span>{dish.pairing}</span>
          <a
            href="#reserve"
            className="font-semibold uppercase tracking-[0.16em] text-[#F4EDE2] transition-colors hover:text-[#C85A32]"
          >
            Reserve →
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function SignatureDishesSection() {
  const [activeLayer, setActiveLayer] = useState(0);
  const assemblyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = assemblyRef.current;
    if (!el) return;

    const layerCards = el.querySelectorAll<HTMLElement>('[data-layer-index]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-layer-index'));
            if (!Number.isNaN(idx)) setActiveLayer(idx);
          }
        });
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: 0.1 }
    );

    layerCards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="signatures" className="relative bg-[#140F0C] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
              Signature Creations
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.05] text-[#F4EDE2] sm:text-5xl lg:text-6xl">
              Plates Defined by <span className="italic font-normal text-[#C9A46B]">Fire &amp; Texture</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B5A798]">
            Four signature compositions from our hearth and pantry—each anchored by patient
            fermentation, live oak embers, and peak-season produce.
          </p>
        </div>

        {/* 4 Signature Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <TiltDishCard key={dish.id} dish={dish} index={idx} />
          ))}
        </div>

        {/* Unforgettable Signature Interaction: Staged Dish Assembly */}
        <div
          ref={assemblyRef}
          className="mt-24 rounded-3xl border border-[rgba(201,164,107,0.2)] bg-[#1A1310] p-6 sm:p-10 lg:p-14"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[rgba(244,237,226,0.1)] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A46B]">
                Anatomy of a Signature
              </p>
              <h3 className="mt-2 font-display text-3xl text-[#F4EDE2] sm:text-4xl">
                Four Stages of <span className="italic text-[#C85A32]">The Hearth Assembly</span>
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#B5A798] sm:text-sm">
              Scroll through or select a stage to inspect how temperature, crust, and acidity come
              together in our signature dry-aged brioche and sourdough melts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Sticky Visual Frame on Desktop */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-2xl border border-[rgba(244,237,226,0.14)] bg-[#140F0C]">
                <img
                  src={
                    activeLayer === 2
                      ? '/images/sourdough-grilled-cheese.webp'
                      : '/images/hearth-brioche-burger.webp'
                  }
                  alt="Signature hearth dish anatomy"
                  className="h-full w-full object-cover transition-all duration-700"
                  style={{
                    transform: `scale(${1 + activeLayer * 0.04})`,
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0C]/90 via-[#140F0C]/20 to-transparent" />

                {/* Stage Pill Overlay */}
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-[rgba(244,237,226,0.16)] bg-[#140F0C]/85 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C85A32]">
                      {ASSEMBLY_LAYERS[activeLayer].label}
                    </span>
                    <span className="text-[11px] text-[#B5A798]">
                      Stage {activeLayer + 1} / {ASSEMBLY_LAYERS.length}
                    </span>
                  </div>
                  <p className="mt-1 font-display text-xl text-[#F4EDE2]">
                    {ASSEMBLY_LAYERS[activeLayer].title}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive / Scroll-Activated Stage Cards */}
            <div className="lg:col-span-6 space-y-4">
              {ASSEMBLY_LAYERS.map((layer, index) => {
                const isActive = activeLayer === index;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    data-layer-index={index}
                    onClick={() => setActiveLayer(index)}
                    className={`w-full text-left rounded-2xl border p-6 transition-all duration-300 ${
                      isActive
                        ? 'border-[#C85A32] bg-[#241C17] shadow-[0_12px_36px_rgba(200,90,50,0.14)]'
                        : 'border-[rgba(244,237,226,0.1)] bg-[#140F0C]/50 hover:border-[rgba(244,237,226,0.25)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                          isActive ? 'text-[#C85A32]' : 'text-[#C9A46B]'
                        }`}
                      >
                        {layer.label}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-transform ${
                          isActive ? 'scale-125 bg-[#C85A32]' : 'bg-[#B5A798]/40'
                        }`}
                      />
                    </div>
                    <h4 className="mt-2 font-display text-2xl text-[#F4EDE2]">{layer.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#B5A798]">{layer.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
