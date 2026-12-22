import { ArrowUpRight, Check, Copy, Users } from 'lucide-react';
import { useState } from 'react';
import { COMMUNITY_IMAGE, OFFICIAL_CHANNELS } from '../data/communityData';
import { SocialIcon } from './SocialIcons';

export function ChannelsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  async function handleCopy(id: string, url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      // Clipboard API may be unavailable in restricted sandboxes
    }
  }

  return (
    <section id="channels" className="border-b border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 lg:text-[34px]">
              অফিশিয়াল Alpha Qx চ্যানেলসমূহ
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              আমাদের সকল ভিডিও লেসন, লিখিত গাইড এবং উন্মুক্ত আলোচনা শুধুমাত্র নিচের চারটি যাচাইকৃত
              চ্যানেলেই পাবেন। প্রতারণা এড়াতে সবসময় এখান থেকেই লিংক যাচাই করুন—মডারেটররা কখনোই টাকা
              বা ব্যক্তিগত পাসওয়ার্ড চাইবেন না।
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              বিনামূল্যে শিক্ষামূলক অ্যাক্সেস · স্বাধীন মডারেশন · কোনো ফান্ড ম্যানেজমেন্ট নয়
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imageError ? (
                <img
                  src={COMMUNITY_IMAGE}
                  alt="নিরিবিলি রিসার্চ রুমে দুইজন শিক্ষার্থী কাঠের টেবিলে বসে চার্ট ও নোট পর্যালোচনা করছেন"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 bg-slate-100 p-6 text-center">
                  <Users className="h-7 w-7 text-slate-500" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-700">
                    যাচাইকৃত Alpha Qx স্টাডি কমিউনিটি
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {OFFICIAL_CHANNELS.map((channel) => {
            const isTelegram = channel.id === 'telegram';
            const isCopied = copiedId === channel.id;

            return (
              <article
                key={channel.id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors duration-150 md:p-8 ${
                  isTelegram
                    ? 'border-[#1D4ED8]/30 bg-[#1D4ED8]/[0.03]'
                    : 'border-slate-200 bg-[#F6F7F9]/60 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{channel.handle}</span>
                    <span>{channel.cadence}</span>
                  </div>

                  <div className="mt-3 flex items-center gap-2.5">
                    <SocialIcon id={channel.id} className="h-5 w-5 text-slate-800" />
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950">
                      {channel.shortLabel}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#1D4ED8]">{channel.focus}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {channel.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                      isTelegram
                        ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                        : 'border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    {channel.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(channel.id, channel.url)}
                    aria-label={`${channel.name} লিংক কপি করুন`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-slate-900" aria-hidden="true" />
                        কপি হয়েছে
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        লিংক কপি করুন
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
