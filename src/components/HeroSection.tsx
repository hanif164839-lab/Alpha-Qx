import { ArrowUpRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE, OFFICIAL_CHANNELS, PolicyKey } from '../data/communityData';
import { SocialIcon } from './SocialIcons';

interface HeroSectionProps {
  onOpenPolicy: (policy: PolicyKey) => void;
}

const SUMMARY_ITEMS = [
  {
    figure: '০৪',
    label: 'অফিশিয়াল লার্নিং চ্যানেল',
    detail: 'Telegram, YouTube, TikTok এবং Facebook',
  },
  {
    figure: '১০০%',
    label: 'শিক্ষামূলক ফোকাস',
    detail: 'কোনো আর্থিক পরামর্শ বা ফান্ড ম্যানেজমেন্ট নয়',
  },
  {
    figure: '০.৫–২%',
    label: 'ঝুঁকি-অধ্যয়নের মানদণ্ড',
    detail: 'আমাদের স্টাডি নোটে ব্যবহৃত রিস্ক মডেল',
  },
  {
    figure: 'ফ্রি',
    label: 'উন্মুক্ত কমিউনিটি অ্যাক্সেস',
    detail: 'স্বাধীন ও পরিচ্ছন্ন শিক্ষামূলক আলোচনা',
  },
];

export function HeroSection({ onOpenPolicy }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200/80 bg-[#F6F7F9]">
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-10 lg:pb-18 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-3 text-sm font-medium text-[#1D4ED8]">
              স্বাধীন মার্কেট বিশ্লেষণ ও ঝুঁকি-সচেতনতা কমিউনিটি
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.18] tracking-[-0.015em] text-slate-950">
              শৃঙ্খলাবদ্ধ মার্কেট বিশ্লেষণ, কাঠামোবদ্ধ শিক্ষার মাধ্যমে।
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 lg:text-[17px]">
              Alpha Qx হলো চার্ট স্ট্রাকচার, ঝুঁকি ব্যবস্থাপনার গণিত এবং নিয়মিত জার্নালিং শেখার
              একটি উন্মুক্ত শিক্ষামূলক কমিউনিটি। কোনো আর্থিক পরামর্শ বা লাভের প্রতিশ্রুতি নয়—শুধুই
              বাস্তবসম্মত বিশ্লেষণ চর্চা।
            </p>

            {/* All 4 social media follow options right at the top above the fold */}
            <div className="mt-7" aria-label="আমাদের অফিশিয়াল সোশ্যাল মিডিয়া চ্যানেল">
              <p className="mb-3 text-sm font-semibold text-slate-900">
                সরাসরি আমাদের অফিশিয়াল চ্যানেলে যুক্ত হন:
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {OFFICIAL_CHANNELS.map((channel) => {
                  const isTelegram = channel.id === 'telegram';
                  return (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex min-h-[52px] items-center justify-between gap-3 rounded-lg border px-4 py-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isTelegram
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                          : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <SocialIcon
                          id={channel.id}
                          className={`h-4 w-4 shrink-0 ${
                            isTelegram ? 'text-white' : 'text-slate-700'
                          }`}
                        />
                        <span className="min-w-0 leading-tight">
                          <span className="block truncate text-sm font-semibold whitespace-nowrap">
                            {channel.ctaLabel}
                          </span>
                          <span
                            className={`block truncate text-xs whitespace-nowrap ${
                              isTelegram ? 'text-blue-100' : 'text-slate-500'
                            }`}
                          >
                            {channel.handle}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isTelegram ? 'text-blue-100' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs leading-relaxed text-slate-500">
              <span>
                শুধুমাত্র শিক্ষামূলক কনটেন্ট। আর্থিক বাজারে মূলধন হারানোর ঝুঁকি রয়েছে।
              </span>
              <button
                type="button"
                onClick={() => onOpenPolicy('risk')}
                className="font-medium text-slate-700 underline underline-offset-4 transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
              >
                ঝুঁকি প্রকাশ পড়ুন
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:min-h-[420px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="সকালের নরম আলোয় সাজানো পড়ার টেবিলে খোলা নোটবুক, কলম ও ল্যাপটপ"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <BookOpen className="h-8 w-8 text-slate-500" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-slate-800">
                    Alpha Qx স্টাডি ডেস্ক
                  </p>
                  <p className="max-w-xs text-sm text-slate-600">
                    মার্কেট স্ট্রাকচার, রিস্ক সাইজিং ও ডিসিপ্লিনড জার্নালিং নিয়ে কাঠামোবদ্ধ নোট।
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {SUMMARY_ITEMS.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="font-display text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                  {item.figure}
                </dt>
                <dd className="text-sm font-semibold text-slate-800">{item.label}</dd>
                <p className="text-xs leading-relaxed text-slate-500">{item.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
