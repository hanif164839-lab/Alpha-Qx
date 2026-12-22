import { X } from 'lucide-react';
import { useEffect } from 'react';
import { CurriculumModule, PolicyDocument } from '../data/communityData';

interface ModalProps {
  policy: PolicyDocument | null;
  moduleItem: CurriculumModule | null;
  onClose: () => void;
}

export function DetailModal({ policy, moduleItem, onClose }: ModalProps) {
  const isOpen = Boolean(policy || moduleItem);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            {policy ? (
              <>
                <p className="text-xs font-medium text-slate-500">{policy.updated}</p>
                <h2
                  id="detail-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950"
                >
                  {policy.title}
                </h2>
              </>
            ) : moduleItem ? (
              <>
                <p className="text-xs font-medium text-slate-500">
                  মডিউল {moduleItem.index} · {moduleItem.categoryLabel} · {moduleItem.level} ·{' '}
                  {moduleItem.duration}
                </p>
                <h2
                  id="detail-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950"
                >
                  {moduleItem.title}
                </h2>
              </>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {policy && (
          <div className="mt-6 space-y-6">
            <p className="text-sm leading-relaxed text-slate-700">{policy.intro}</p>
            {policy.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="font-display text-base font-semibold text-slate-950">
                  {section.heading}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{section.body}</p>
              </div>
            ))}
          </div>
        )}

        {moduleItem && (
          <div className="mt-6 space-y-6">
            <p className="text-sm leading-relaxed text-slate-700">{moduleItem.summary}</p>
            <div>
              <h3 className="font-display text-base font-semibold text-slate-950">
                আলোচিত বিষয়সমূহ
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {moduleItem.topics.map((topic, idx) => (
                  <li key={topic} className="flex gap-3">
                    <span className="pt-0.5 font-mono text-xs text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
              {moduleItem.studyNote}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center rounded-md bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
