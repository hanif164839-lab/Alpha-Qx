import { RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DRAWDOWN_RECOVERY_TABLE, calculateRiskExercise } from '../utils/riskMath';

const DEFAULT_VALUES = {
  practiceBalance: '10000',
  riskPercent: '1',
  stopDistancePoints: '20',
  valuePerPoint: '1',
};

export function RiskWorksheetSection() {
  const [practiceBalance, setPracticeBalance] = useState(DEFAULT_VALUES.practiceBalance);
  const [riskPercent, setRiskPercent] = useState(DEFAULT_VALUES.riskPercent);
  const [stopDistancePoints, setStopDistancePoints] = useState(DEFAULT_VALUES.stopDistancePoints);
  const [valuePerPoint, setValuePerPoint] = useState(DEFAULT_VALUES.valuePerPoint);

  const result = useMemo(
    () =>
      calculateRiskExercise({
        practiceBalance: Number(practiceBalance),
        riskPercent: Number(riskPercent),
        stopDistancePoints: Number(stopDistancePoints),
        valuePerPoint: Number(valuePerPoint),
      }),
    [practiceBalance, riskPercent, stopDistancePoints, valuePerPoint],
  );

  function handleReset() {
    setPracticeBalance(DEFAULT_VALUES.practiceBalance);
    setRiskPercent(DEFAULT_VALUES.riskPercent);
    setStopDistancePoints(DEFAULT_VALUES.stopDistancePoints);
    setValuePerPoint(DEFAULT_VALUES.valuePerPoint);
  }

  return (
    <section
      id="risk-framework"
      className="border-b border-slate-200/80 bg-[#F6F7F9] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 lg:text-[34px]">
            ঝুঁকি ও ড্রডাউন গণনা ওয়ার্কশিট
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            যেকোনো চার্ট বিশ্লেষণের আগেই সম্ভাব্য ঝুঁকি হিসাব করা জরুরি। এই শিক্ষামূলক ওয়ার্কশিটে
            দেখুন ঝুঁকির শতাংশ কীভাবে পুঁজি সুরক্ষা ও পুনরুদ্ধার গণিতকে প্রভাবিত করে।
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <h3 className="font-display text-lg font-semibold text-slate-950">
                অনুশীলনের তথ্য দিন
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                রিসেট করুন
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="practice-balance"
                  className="block text-sm font-medium text-slate-700"
                >
                  অনুশীলন ব্যালেন্স (USD)
                </label>
                <input
                  id="practice-balance"
                  type="number"
                  min="1"
                  max="10000000"
                  step="100"
                  value={practiceBalance}
                  onChange={(e) => setPracticeBalance(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-950 tabular-nums transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="risk-percent"
                  className="block text-sm font-medium text-slate-700"
                >
                  প্রতি উদাহরণে ঝুঁকির হার (%)
                </label>
                <input
                  id="risk-percent"
                  type="number"
                  min="0.1"
                  max="25"
                  step="0.1"
                  value={riskPercent}
                  onChange={(e) => setRiskPercent(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-950 tabular-nums transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="stop-distance"
                  className="block text-sm font-medium text-slate-700"
                >
                  ইনভ্যালিডেশন দূরত্ব (পয়েন্ট)
                </label>
                <input
                  id="stop-distance"
                  type="number"
                  min="0.1"
                  step="1"
                  value={stopDistancePoints}
                  onChange={(e) => setStopDistancePoints(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-950 tabular-nums transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="unit-value"
                  className="block text-sm font-medium text-slate-700"
                >
                  প্রতি পয়েন্টে ইউনিট মান (USD)
                </label>
                <input
                  id="unit-value"
                  type="number"
                  min="0.01"
                  step="0.1"
                  value={valuePerPoint}
                  onChange={(e) => setValuePerPoint(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-950 tabular-nums transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
              </div>
            </div>

            {!result.valid ? (
              <p
                role="alert"
                className="mt-6 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
              >
                {result.error}
              </p>
            ) : (
              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    সর্বোচ্চ ঝুঁকিপূর্ণ অর্থ (প্রতি উদাহরণে)
                  </dt>
                  <dd
                    data-testid="risk-amount-output"
                    className="mt-1 font-mono text-2xl font-medium text-slate-950 tabular-nums"
                  >
                    $
                    {result.riskAmount.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">উদাহরণস্বরূপ ইউনিট সাইজ</dt>
                  <dd className="mt-1 font-mono text-2xl font-medium text-slate-950 tabular-nums">
                    {result.illustrativeUnits.toLocaleString('en-US', {
                      maximumFractionDigits: 2,
                    })}{' '}
                    ইউনিট
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    ১০% ড্রডাউনে পৌঁছাতে ধারাবাহিক ক্ষতি
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-medium text-slate-900 tabular-nums">
                    {result.lossBufferToTenPercent} বার ধারাবাহিক
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    ৫ বার ধারাবাহিক ক্ষতির পর ব্যালেন্স
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-medium text-slate-900 tabular-nums">
                    $
                    {result.equityAfterFiveLosses.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                    <span className="ml-1.5 font-sans text-xs text-slate-500">
                      (ফিরতে {result.recoveryPercentForCustomFiveLosses}% প্রয়োজন)
                    </span>
                  </dd>
                </div>
              </dl>
            )}

            <p className="mt-6 text-xs leading-relaxed text-slate-500">
              বিঃদ্রঃ এই টুলটি শুধুমাত্র ঝুঁকি গণনা বোঝানোর জন্য। এটি কোনো লাভের পূর্বাভাস দেয় না বা
              আর্থিক পরামর্শ প্রদান করে না।
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 md:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-950">
                ড্রডাউন পুনরুদ্ধার অনুপাত
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                ক্ষতি যত বড় হয়, আগের অবস্থায় ফিরতে তার চেয়ে বেশি শতাংশ বৃদ্ধি দরকার হয়। তাই
                ছোট ঝুঁকি নিয়ে অনুশীলন করা জরুরি।
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th className="py-2.5 pr-4 font-medium">ড্রডাউন</th>
                      <th className="py-2.5 pr-4 font-medium">ফিরতে প্রয়োজন</th>
                      <th className="py-2.5 font-medium">ব্যাখ্যা</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {DRAWDOWN_RECOVERY_TABLE.map((row) => (
                      <tr key={row.drawdownPercent}>
                        <td className="py-3 pr-4 font-mono text-slate-900 tabular-nums">
                          -{row.drawdownPercent}%
                        </td>
                        <td className="py-3 pr-4 font-mono font-medium text-[#1D4ED8] tabular-nums">
                          +{row.recoveryPercent.toFixed(1)}%
                        </td>
                        <td className="py-3 text-xs text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
              সূত্র: পুনরুদ্ধার % = [১ / (১ &minus; ক্ষতির ভগ্নাংশ) &minus; ১] &times; ১০০।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
