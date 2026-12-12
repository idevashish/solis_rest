import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ATMOSPHERE_SPACES } from '../data/restaurantData';

export function AtmosphereSection() {
  const [selectedId, setSelectedId] = useState(ATMOSPHERE_SPACES[0].id);
  const current = ATMOSPHERE_SPACES.find((s) => s.id === selectedId) ?? ATMOSPHERE_SPACES[0];

  return (
    <section id="atmosphere" className="relative bg-[#140F0C] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
              The Dining Atmosphere
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.05] text-[#F4EDE2] sm:text-5xl lg:text-6xl">
              An Evening <span className="italic font-normal text-[#C9A46B]">Worth Lingering</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B5A798]">
            Warm amber pendants, salvaged walnut, matte stoneware, and the low hum of conversation
            around an open white-oak hearth. Explore each corner of the room.
          </p>
        </div>

        {/* Interactive Spatial Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Large Cross-Dissolving Visual Stage */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[rgba(244,237,226,0.14)] bg-[#1E1713] shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0C]/90 via-[#140F0C]/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                <span className="inline-block rounded-full border border-[rgba(201,164,107,0.4)] bg-[#140F0C]/75 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#C9A46B] backdrop-blur-sm">
                  {current.capacity}
                </span>
                <h3 className="mt-3 font-display text-3xl text-[#F4EDE2] sm:text-4xl">
                  {current.name}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#D8CEC0]">
                  {current.description}
                </p>
              </div>
            </div>
          </div>

          {/* Space Selector Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            {ATMOSPHERE_SPACES.map((space, idx) => {
              const isSelected = space.id === current.id;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setSelectedId(space.id)}
                  className={`group flex flex-1 flex-col justify-center rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#C85A32] bg-[#241C17] shadow-[0_10px_30px_rgba(200,90,50,0.16)]'
                      : 'border-[rgba(244,237,226,0.1)] bg-[#1A1310] hover:border-[rgba(244,237,226,0.28)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A46B]">
                      0{idx + 1} · {space.mood}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? 'bg-[#C85A32]' : 'bg-[#F4EDE2]/20 group-hover:bg-[#C9A46B]'
                      }`}
                    />
                  </div>
                  <p className="mt-1.5 font-display text-2xl text-[#F4EDE2]">{space.name}</p>
                  <p className="mt-1 text-xs text-[#B5A798]">{space.capacity}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
