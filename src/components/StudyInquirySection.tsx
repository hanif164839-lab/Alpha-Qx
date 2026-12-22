import { CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PolicyKey } from '../data/communityData';
import {
  StudyInquiryErrors,
  hasValidationErrors,
  validateStudyInquiry,
} from '../utils/riskMath';

interface StudyInquirySectionProps {
  onOpenPolicy: (policy: PolicyKey) => void;
}

const TOPICS = [
  'মার্কেট স্ট্রাকচার বেসিকস',
  'রিস্ক সাইজিং ও ড্রডাউন গণিত',
  'জার্নালিং ও রিভিউ অভ্যাস',
  'কমিউনিটি নীতিমালা সম্পর্কিত প্রশ্ন',
];

export function StudyInquirySection({ onOpenPolicy }: StudyInquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [acknowledgedDisclaimer, setAcknowledgedDisclaimer] = useState(false);
  const [errors, setErrors] = useState<StudyInquiryErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    topic: string;
    email: string;
  } | null>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const validationErrors = validateStudyInquiry({
      fullName,
      email,
      topic,
      message,
      acknowledgedDisclaimer,
    });

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord({
      name: fullName.trim(),
      topic,
      email: email.trim(),
    });
    setFullName('');
    setEmail('');
    setMessage('');
    setAcknowledgedDisclaimer(false);
  }

  return (
    <section id="contact" className="border-b border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 lg:text-[34px]">
              পছন্দের শিক্ষামূলক বিষয় জানান
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              চার্ট পরিভাষা, ঝুঁকি গণনা বা আমাদের কমিউনিটি নীতিমালা নিয়ে কোনো প্রশ্ন থাকলে নিচের
              ফর্মের মাধ্যমে জানান।
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              আমরা কখনোই ব্রোকার পাসওয়ার্ড, অ্যাকাউন্ট ব্যালেন্স বা পেমেন্ট তথ্য সংগ্রহ করি না।
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F6F7F9]/60 p-6 md:p-8 lg:col-span-7">
            {submittedRecord ? (
              <div role="status" className="flex flex-col items-start gap-4 py-4">
                <CheckCircle2 className="h-7 w-7 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-950">
                    আপনার স্টাডি টপিক অনুরোধ গ্রহণ করা হয়েছে
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    ধন্যবাদ, {submittedRecord.name}। আপনার{' '}
                    <span className="font-medium text-slate-900">{submittedRecord.topic}</span>{' '}
                    বিষয়ক অনুরোধটি এই ব্রাউজার সেশনে যাচাই করা হয়েছে ({submittedRecord.email})।
                    তাৎক্ষণিক আলোচনার জন্য উপরের টেলিগ্রাম বা ইউটিউব চ্যানেলে যুক্ত হন।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="mt-2 inline-flex min-h-[40px] items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  আরেকটি বিষয় পাঠান
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-medium text-slate-700"
                    >
                      পূর্ণ নাম
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="আপনার নাম"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-medium text-slate-700"
                    >
                      ইমেইল ঠিকানা
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-sm font-medium text-slate-700"
                  >
                    শেখার বিষয়
                  </label>
                  <select
                    id="inquiry-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  >
                    {TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-medium text-slate-700"
                  >
                    প্রশ্ন বা পরামর্শ
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="কোন ধারণা, রিস্ক ফর্মুলা বা চার্ট টপিক নিয়ে জানতে চান লিখুন..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-600">
                    <input
                      type="checkbox"
                      checked={acknowledgedDisclaimer}
                      onChange={(e) => {
                        setAcknowledgedDisclaimer(e.target.checked);
                        if (errors.acknowledgedDisclaimer) {
                          setErrors((p) => ({ ...p, acknowledgedDisclaimer: undefined }));
                        }
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#1D4ED8]"
                    />
                    <span>
                      আমি বুঝি যে Alpha Qx শুধুমাত্র একটি শিক্ষামূলক কমিউনিটি, কোনো আর্থিক পরামর্শ
                      দেয় না, এবং আমি{' '}
                      <button
                        type="button"
                        onClick={() => onOpenPolicy('risk')}
                        className="font-medium text-slate-900 underline underline-offset-2 hover:text-[#1D4ED8]"
                      >
                        ঝুঁকি প্রকাশ
                      </button>{' '}
                      ও{' '}
                      <button
                        type="button"
                        onClick={() => onOpenPolicy('privacy')}
                        className="font-medium text-slate-900 underline underline-offset-2 hover:text-[#1D4ED8]"
                      >
                        গোপনীয়তা নীতি
                      </button>{' '}
                      পড়েছি।
                    </span>
                  </label>
                  {errors.acknowledgedDisclaimer && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.acknowledgedDisclaimer}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  জমা দিন
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
