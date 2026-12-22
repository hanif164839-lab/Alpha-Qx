import { OFFICIAL_CHANNELS, PolicyKey } from '../data/communityData';

interface FooterProps {
  onOpenPolicy: (policy: PolicyKey) => void;
}

const POLICY_LINKS: { key: PolicyKey; label: string }[] = [
  { key: 'risk', label: 'ঝুঁকি প্রকাশ (Risk Disclosure)' },
  { key: 'privacy', label: 'গোপনীয়তা নীতি (Privacy Policy)' },
  { key: 'terms', label: 'ব্যবহারের শর্তাবলি (Terms)' },
  { key: 'guidelines', label: 'কমিউনিটি নির্দেশিকা' },
];

export function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer className="bg-[#F6F7F9] py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="font-display text-sm font-semibold text-slate-950">
            গুরুত্বপূর্ণ শিক্ষামূলক ও ঝুঁকি প্রকাশ (Risk Disclosure)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Alpha Qx একটি স্বাধীন শিক্ষামূলক কমিউনিটি, যা মার্কেট স্ট্রাকচার পড়া, ঝুঁকি-গণনা এবং
            ডিসিপ্লিনড জার্নালিং অভ্যাস নিয়ে কাজ করে। এই ওয়েবসাইট অথবা আমাদের YouTube, TikTok,
            Facebook ও Telegram চ্যানেলে প্রকাশিত কোনো তথ্যই আর্থিক, বিনিয়োগ, কর বা আইনি পরামর্শ
            নয়। আমরা কোনো তহবিল পরিচালনা করি না, ব্রোকার হিসেবে কাজ করি না এবং কোনো নির্দিষ্ট
            ফলাফলের নিশ্চয়তা দিই না। আর্থিক বাজারে অংশগ্রহণে মূলধন হারানোর উল্লেখযোগ্য ঝুঁকি রয়েছে
            এবং এটি সবার জন্য উপযুক্ত নয়। যেকোনো আর্থিক সিদ্ধান্ত নেওয়ার আগে নিজস্ব যাচাই করুন এবং
            প্রয়োজনে লাইসেন্সপ্রাপ্ত পেশাদারের পরামর্শ নিন।
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 border-b border-slate-200 pb-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p
              style={{ fontFamily: 'var(--font-brand)' }}
              className="text-lg font-bold tracking-tight text-slate-950"
            >
              Alpha Qx
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
              কাঠামোবদ্ধ চার্ট বিশ্লেষণ, ঝুঁকি ব্যবস্থাপনার গণিত ও উন্মুক্ত শিক্ষামূলক চর্চা।
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">অফিশিয়াল চ্যানেলসমূহ</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              {OFFICIAL_CHANNELS.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-slate-950 hover:underline underline-offset-4"
                  >
                    {channel.shortLabel} — {channel.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">নীতিমালা ও মানদণ্ড</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              {POLICY_LINKS.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy(item.key)}
                    className="transition-colors hover:text-slate-950 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; ২০২৬ Alpha Qx শিক্ষামূলক কমিউনিটি। সর্বস্বত্ব সংরক্ষিত।</p>
          <p>শুধুমাত্র শিক্ষামূলক রেফারেন্স · কোনো বিনিয়োগ পরামর্শ নয়।</p>
        </div>
      </div>
    </footer>
  );
}
