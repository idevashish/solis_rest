import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DietaryTag,
  type MenuCategory,
} from '../data/restaurantData';

const DIETARY_FILTERS: Array<'All' | DietaryTag> = ['All', 'V', 'VG', 'GF', 'Signature'];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Starters');
  const [dietaryFilter, setDietaryFilter] = useState<'All' | DietaryTag>('All');

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = item.category === activeCategory;
    const matchesDietary =
      dietaryFilter === 'All' || (item.dietary && item.dietary.includes(dietaryFilter));
    return matchesCategory && matchesDietary;
  });

  return (
    <section id="menu" className="relative bg-[#F5EFE6] py-24 text-[#1B1410] sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
              Seasonal Menu · Editable Sample Selection
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
              The Evening <span className="italic font-normal text-[#5E5045]">Table</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5E5045]">
            Crafted daily from heritage grains, local harvests, and wood-fired cuts. Menu items and
            seasonal pricing below are structured as editable sample offerings.
          </p>
        </div>

        {/* Category Navigation + Dietary Filter */}
        <div className="mt-10 flex flex-col gap-5 border-y border-[#1B1410]/12 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                    isActive ? 'text-[#F4EDE2]' : 'text-[#5E5045] hover:text-[#1B1410]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1B1410]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5045]">
              Filter:
            </span>
            {DIETARY_FILTERS.map((tag) => {
              const active = dietaryFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setDietaryFilter(tag)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#C85A32] bg-[#C85A32] text-[#F4EDE2]'
                      : 'border-[#1B1410]/20 text-[#5E5045] hover:border-[#1B1410]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${dietaryFilter}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredItems.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-[#1B1410]/15 bg-[#EBE3D5]/60 p-10 text-center">
                <p className="font-display text-2xl text-[#1B1410]">
                  No dishes match “{dietaryFilter}” in {activeCategory}.
                </p>
                <button
                  type="button"
                  onClick={() => setDietaryFilter('All')}
                  className="mt-4 rounded-full bg-[#1B1410] px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#F4EDE2]"
                >
                  Show All {activeCategory}
                </button>
              </div>
            ) : (
              filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col sm:flex-row gap-5 rounded-2xl border border-[#1B1410]/10 bg-[#FAF6F0] p-4 shadow-[0_8px_28px_rgba(27,20,16,0.05)] transition-all duration-300 hover:border-[#C85A32]/50 hover:shadow-[0_14px_36px_rgba(27,20,16,0.1)]"
                >
                  <div className="h-44 w-full sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#EBE3D5]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-2xl font-medium leading-tight text-[#1B1410]">
                          {item.name}
                        </h3>
                        <span className="shrink-0 font-display text-xl font-semibold text-[#C85A32]">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5E5045]">
                        {item.description}
                      </p>
                    </div>
                    {item.dietary && item.dietary.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.dietary.map((badge) => (
                          <span
                            key={badge}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                              badge === 'Signature'
                                ? 'bg-[#C85A32]/15 text-[#C85A32]'
                                : 'bg-[#6E7855]/15 text-[#4E573B]'
                            }`}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* Legend */}
        <p className="mt-8 text-xs text-[#5E5045]">
          Dietary Key: <strong className="font-semibold">V</strong> Vegetarian ·{' '}
          <strong className="font-semibold">VG</strong> Vegan ·{' '}
          <strong className="font-semibold">GF</strong> Gluten-Free ·{' '}
          <strong className="font-semibold">Hearth-Fired</strong> Prepared over live white-oak embers
        </p>
      </div>
    </section>
  );
}
