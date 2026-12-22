import { ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import {
  CURRICULUM_MODULES,
  CurriculumCategory,
  CurriculumModule,
} from '../data/communityData';

interface CurriculumSectionProps {
  onSelectModule: (module: CurriculumModule) => void;
}

const CATEGORIES: { value: CurriculumCategory; label: string }[] = [
  { value: 'All', label: 'সকল মডিউল' },
  { value: 'Structure', label: 'স্ট্রাকচার' },
  { value: 'Risk', label: 'ঝুঁকি' },
  { value: 'Psychology', label: 'মানসিকতা' },
];

export function CurriculumSection({ onSelectModule }: CurriculumSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CurriculumCategory>('All');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleModules =
    activeCategory === 'All'
      ? CURRICULUM_MODULES
      : CURRICULUM_MODULES.filter((mod) => mod.category === activeCategory);

  return (
    <section id="curriculum" className="border-b border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 lg:text-[34px]">
              মূল স্টাডি সিলেবাস
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              আমাদের লিখিত নোট ও ভিডিও সেশনগুলো মৌলিক বিশ্লেষণ দক্ষতার ওপর তৈরি। যেকোনো মডিউলে ক্লিক
              করে বিস্তারিত সিলেবাস দেখুন।
            </p>
          </div>

          <div
            role="tablist"
            aria-label="বিষয় অনুযায়ী সিলেবাস ফিল্টার করুন"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {CATEGORIES.map((tab) => {
              const selected = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.value)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    selected
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          মোট {CURRICULUM_MODULES.length}টি মডিউলের মধ্যে {visibleModules.length}টি দেখানো হচ্ছে
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {visibleModules.map((mod) => {
            const isWide = activeCategory === 'All' && mod.spanWide;
            const showImage = Boolean(mod.image) && !brokenImages[mod.id];
            const orderClass =
              activeCategory === 'All'
                ? mod.id === 'session-journaling'
                  ? 'lg:order-4'
                  : mod.id === 'behavioral-discipline'
                    ? 'lg:order-3'
                    : ''
                : '';

            return (
              <article
                key={mod.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F6F7F9]/60 transition-colors duration-150 hover:border-slate-300 hover:bg-white ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                } ${orderClass}`}
              >
                {mod.image && isWide ? (
                  <div className="grid h-full grid-cols-1 md:grid-cols-12">
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 md:col-span-5 md:aspect-auto">
                      {showImage ? (
                        <img
                          src={mod.image}
                          alt={mod.imageAlt ?? mod.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [mod.id]: true }))
                          }
                          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full min-h-[200px] items-center justify-center bg-slate-100 text-slate-400">
                          <Layers className="h-8 w-8" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono text-slate-700">{mod.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.level}</span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.duration}</span>
                        </div>
                        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-slate-950">
                          {mod.index}. {mod.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">{mod.summary}</p>
                        <p className="mt-3 text-xs leading-relaxed text-slate-500">
                          শেখার লক্ষ্য: {mod.outcome}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-slate-200/80 pt-4">
                        <button
                          type="button"
                          onClick={() => onSelectModule(mod)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#1D4ED8] transition-colors hover:text-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                        >
                          বিস্তারিত সিলেবাস দেখুন
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between p-6 md:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono text-slate-700">{mod.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{mod.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{mod.level}</span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-slate-950">
                        {mod.index}. {mod.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{mod.summary}</p>
                      <p className="mt-3 text-xs leading-relaxed text-slate-500">
                        {mod.duration} · {mod.outcome}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-200/80 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectModule(mod)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#1D4ED8] transition-colors hover:text-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                      >
                        বিস্তারিত সিলেবাস দেখুন
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
