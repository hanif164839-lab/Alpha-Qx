import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, STANDARDS_COMPARISON } from '../data/communityData';

export function StandardsSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleFaq(id: string) {
    setOpenFaqId((current) => (current === id ? null : id));
  }

  return (
    <section id="standards" className="border-b border-slate-200/80 bg-[#F6F7F9] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 lg:text-[34px]">
            কমিউনিটি নীতিমালা ও স্বচ্ছতা
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            পরিষ্কার সীমারেখা আমাদের শিক্ষার পরিবেশকে সৎ ও নিরাপদ রাখে। Alpha Qx থেকে কী পাবেন এবং
            কী পাবেন না—তার স্পষ্ট বিবরণ নিচে দেওয়া হলো।
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-600">
                  <th className="w-[20%] px-6 py-4 font-medium">বিষয়</th>
                  <th className="w-[40%] px-6 py-4 font-medium text-slate-900">
                    Alpha Qx যা প্রদান করে
                  </th>
                  <th className="w-[40%] px-6 py-4 font-medium text-slate-700">
                    Alpha Qx যা কখনোই দেয় না
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STANDARDS_COMPARISON.map((row) => (
                  <tr key={row.topic} className="align-top">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.topic}</td>
                    <td className="px-6 py-4 leading-relaxed text-slate-700">{row.weProvide}</td>
                    <td className="px-6 py-4 leading-relaxed text-slate-600">
                      {row.weDoNotProvide}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950">
              সাধারণ জিজ্ঞাসা (FAQ)
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              আমাদের স্টাডি গ্রুপ, মডারেশন নিয়ম ও ঝুঁকি সম্পর্কে সর্বাধিক জিজ্ঞাসিত প্রশ্নের সহজ
              উত্তর।
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
                  >
                    <span className="font-display text-base font-semibold text-slate-950">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-slate-900' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pr-12 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
