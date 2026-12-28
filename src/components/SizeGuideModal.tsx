import { useEffect } from 'react';
import { X, Ruler } from 'lucide-react';
import { SIZE_GUIDE_ROWS, SIZE_MEASUREMENT_TIPS } from '../data/sizeGuide';
import { useStore } from '../context/StoreContext';

export function SizeGuideModal() {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useStore();

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isSizeGuideOpen, setIsSizeGuideOpen]);

  if (!isSizeGuideOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="راهنمای سایزبندی پوشاک زنانه"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsSizeGuideOpen(false)}
    >
      <div
        className="w-full max-w-xl bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-3xl shadow-2xl border border-[var(--brand-border)] overflow-hidden max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[var(--brand-dark)] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-white/10 text-[#DFC496] flex items-center justify-center">
              <Ruler className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold">راهنمای سایزبندی لارا بوتیک</h2>
              <p className="text-[11px] text-stone-300">اندازه‌های تقریبی بر حسب سانتی‌متر</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsSizeGuideOpen(false)}
            aria-label="بستن راهنمای سایز"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          <div className="overflow-x-auto rounded-2xl border border-[var(--brand-border)]">
            <table className="w-full text-right text-xs sm:text-sm">
              <thead className="bg-[var(--brand-surface-alt)] text-[var(--brand-text)]">
                <tr>
                  <th className="py-3 px-3 font-bold whitespace-nowrap">سایز</th>
                  <th className="py-3 px-3 font-bold whitespace-nowrap">معادل عددی</th>
                  <th className="py-3 px-3 font-bold whitespace-nowrap">دور سینه</th>
                  <th className="py-3 px-3 font-bold whitespace-nowrap">دور کمر</th>
                  <th className="py-3 px-3 font-bold whitespace-nowrap">دور باسن</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--brand-border)] tabular-nums">
                {SIZE_GUIDE_ROWS.map((row) => (
                  <tr key={row.sizeLabel} className="hover:bg-[var(--brand-background)]">
                    <td className="py-2.5 px-3 font-bold text-[var(--brand-primary)] whitespace-nowrap">
                      {row.sizeLabel}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">{row.iranianSize}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap">{row.bustCm}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap">{row.waistCm}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap">{row.hipCm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-2 text-xs text-[var(--brand-muted)] leading-relaxed bg-[var(--brand-background)] p-4 rounded-2xl border border-[var(--brand-border)]">
            <p className="font-bold text-[var(--brand-text)]">نکات مهم انتخاب سایز:</p>
            <ul className="space-y-1.5 list-disc pr-4">
              {SIZE_MEASUREMENT_TIPS.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setIsSizeGuideOpen(false)}
            className="w-full py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            بستن راهنما
          </button>
        </div>
      </div>
    </div>
  );
}
