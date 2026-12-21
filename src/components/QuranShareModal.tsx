import { useRef, useState, forwardRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';
import type { Verse } from '../lib/quran-service';

interface Props {
  verse: Verse;
  surahName: string;
  surahNumber: number;
  open: boolean;
  onClose: () => void;
}

const TEMPLATES = [
  {
    id: 'emerald',
    name: 'Zamrud Emas',
    bg: 'linear-gradient(135deg, #042119 0%, #0A4031 55%, #062B21 100%)',
    textColor: '#ffffff',
    subColor: '#D1E4DC',
    accentColor: '#E8C76A',
    badgeBg: 'rgba(232, 199, 106, 0.16)',
    divider: 'rgba(232, 199, 106, 0.45)',
    borderFrame: 'rgba(232, 199, 106, 0.35)',
    previewFrom: '#042119',
    previewTo: '#0A4031',
  },
  {
    id: 'amber',
    name: 'Emas',
    bg: 'linear-gradient(135deg, #7B3F00 0%, #C07800 50%, #F59E0B 100%)',
    textColor: '#ffffff',
    subColor: 'rgba(255,255,255,0.82)',
    accentColor: '#FFF7DF',
    badgeBg: 'rgba(255,255,255,0.2)',
    divider: 'rgba(255,255,255,0.25)',
    borderFrame: 'rgba(255,255,255,0.25)',
    previewFrom: '#7B3F00',
    previewTo: '#F59E0B',
  },
  {
    id: 'dark',
    name: 'Gelap',
    bg: 'linear-gradient(135deg, #0a0f1e 0%, #1a2540 100%)',
    textColor: '#e2e8f0',
    subColor: 'rgba(226,232,240,0.68)',
    accentColor: '#F6C424',
    badgeBg: 'rgba(255,255,255,0.08)',
    divider: 'rgba(255,255,255,0.15)',
    borderFrame: 'rgba(255,255,255,0.15)',
    previewFrom: '#0a0f1e',
    previewTo: '#1a2540',
  },
  {
    id: 'purple',
    name: 'Ungu',
    bg: 'linear-gradient(135deg, #2D1B69 0%, #6D28D9 50%, #7C3AED 100%)',
    textColor: '#ffffff',
    subColor: 'rgba(255,255,255,0.78)',
    accentColor: '#FDE68A',
    badgeBg: 'rgba(255,255,255,0.15)',
    divider: 'rgba(255,255,255,0.2)',
    borderFrame: 'rgba(255,255,255,0.22)',
    previewFrom: '#2D1B69',
    previewTo: '#7C3AED',
  },
];

export function QuranShareModal({ verse, surahName, surahNumber, open, onClose }: Props) {
  const [selected, setSelected] = useState(0);
  const [exporting, setExporting] = useState(false);
  const captureRef = useRef<HTMLDivElement>(null);
  const tpl = TEMPLATES[selected];

  // Hide BottomNav while modal is open
  useEffect(() => {
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, []);

  const handleExport = async () => {
    if (!captureRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(captureRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: null,
        logging: false,
      });
      canvas.toBlob(async (blob) => {
        if (!blob) { toast.error('Gagal membuat gambar'); setExporting(false); return; }
        const file = new File([blob], `quran-${surahName}-${verse.number}.png`, { type: 'image/png' });
        if (navigator.share && navigator.canShare?.({ files: [file] })) {
          try { await navigator.share({ files: [file], title: `QS. ${surahName} : ${verse.number}` }); toast.success('Berhasil dibagikan!'); }
          catch {}
        } else {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = file.name; a.click();
          URL.revokeObjectURL(url);
          toast.success('Gambar tersimpan!');
        }
        setExporting(false);
      }, 'image/png');
    } catch { toast.error('Gagal mengekspor'); setExporting(false); }
  };

  const handleCopy = () => {
    const text = [
      verse.arabic,
      verse.translation ? `"${verse.translation}"` : '',
      `— QS. ${surahName} [${surahNumber}:${verse.number}]`
    ].filter(Boolean).join('\n\n');
    navigator.clipboard.writeText(text);
    toast.success('Ayat disalin!');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />

          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-[#0f1923] rounded-t-3xl shadow-2xl flex flex-col max-w-2xl mx-auto"
            style={{ maxHeight: '90dvh' }}
          >
            {/* Handle bar */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-slate-200 dark:bg-slate-700" />
            </div>

            <div className="overflow-y-auto flex-1 px-5 pb-8 pt-2">
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Bagikan Ayat</h2>
                  <p className="text-xs text-slate-400">QS. {surahName} : {verse.number}</p>
                </div>
                <button onClick={onClose}
                  className="size-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors">
                  <span className="material-symbols-outlined text-slate-500 text-lg">close</span>
                </button>
              </div>

              {/* Template Picker as mini cards — horizontal scroll */}
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Pilih Template</p>
              <div className="flex gap-3 overflow-x-auto [scrollbar-width:none] pb-3 mb-5 -mx-1 px-1">
                {TEMPLATES.map((t, i) => (
                  <button key={t.id} onClick={() => setSelected(i)}
                    className={`shrink-0 rounded-2xl overflow-hidden transition-all ${selected === i ? 'ring-2 ring-primary ring-offset-2 scale-105' : 'opacity-60 hover:opacity-80'}`}
                    style={{ width: 90 }}
                  >
                    {/* Mini card preview */}
                    <div style={{ background: `linear-gradient(135deg, ${t.previewFrom}, ${t.previewTo})`, padding: '10px 8px', minHeight: 120 }}>
                      <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 99, padding: '2px 6px', display: 'inline-block', marginBottom: 6 }}>
                        <div style={{ width: 28, height: 4, background: 'rgba(255,255,255,0.6)', borderRadius: 2 }} />
                      </div>
                      <div style={{ textAlign: 'right', marginBottom: 6 }}>
                        {[1,0.85,0.7].map((w,idx) => (
                          <div key={idx} style={{ height: 4, background: 'rgba(255,255,255,0.55)', borderRadius: 2, marginBottom: 3, width: `${w * 100}%`, marginLeft: 'auto' }} />
                        ))}
                      </div>
                      <div style={{ height: 1, background: 'rgba(255,255,255,0.2)', marginBottom: 6 }} />
                      {[1,0.75].map((w,idx) => (
                        <div key={idx} style={{ height: 3, background: 'rgba(255,255,255,0.35)', borderRadius: 2, marginBottom: 3, width: `${w*100}%` }} />
                      ))}
                    </div>
                    <div className={`py-1.5 text-center text-[10px] font-bold ${selected===i ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}>
                      {t.name}
                    </div>
                  </button>
                ))}
              </div>

              {/* Full Preview Card (captured by html2canvas) */}
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Preview</p>
              <div className="rounded-2xl overflow-hidden shadow-xl mb-5 mx-auto" style={{ maxWidth: 380 }}>
                <QuranCard ref={captureRef} verse={verse} surahName={surahName} surahNumber={surahNumber} template={tpl} />
              </div>

              {/* Actions */}
              <div className="flex gap-2.5 sm:gap-3">
                <button onClick={handleCopy}
                  className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-3 px-2 rounded-2xl border border-border-light dark:border-white/15 bg-white dark:bg-card-dark text-[#0F1B17] dark:text-[#F0F5F2] font-semibold text-xs sm:text-sm hover:bg-surface-subtle transition-all">
                  <span className="material-symbols-outlined text-lg text-primary">content_copy</span>
                  Salin Ayat
                </button>
                <button onClick={handleExport} disabled={exporting}
                  className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-3 px-2 rounded-2xl bg-gold text-emerald-deep font-display font-bold text-xs sm:text-sm hover:bg-gold-bright transition-all disabled:opacity-60 shadow-ns-soft">
                  {exporting
                    ? <><span className="material-symbols-outlined text-lg animate-spin">sync</span> Menyiapkan...</>
                    : <><span className="material-symbols-outlined text-lg">share</span> Bagikan Kartu</>}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ---- Card rendered & captured by html2canvas ---- */
interface CardProps { verse: Verse; surahName: string; surahNumber: number; template: typeof TEMPLATES[number]; }

const QuranCard = forwardRef<HTMLDivElement, CardProps>(({ verse, surahName, surahNumber, template: tpl }, ref) => {
  const shortArab = verse.arabic.length > 300 ? verse.arabic.slice(0, 300) + '...' : verse.arabic;
  const shortTrans = verse.translation && verse.translation.length > 250
    ? verse.translation.slice(0, 250) + '...'
    : verse.translation;

  return (
    <div ref={ref} style={{ background: tpl.bg, padding: '24px', position: 'relative', overflow: 'hidden', width: '100%' }}>
      {/* Inner gold frame */}
      <div style={{ border: `1px solid ${tpl.borderFrame}`, borderRadius: 16, padding: '22px 18px', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <span style={{ display: 'inline-block', background: tpl.badgeBg, color: tpl.accentColor, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', padding: '4px 12px', borderRadius: 999 }}>
            QS. {surahName}
          </span>
        </div>

        {/* Arabic */}
        <p style={{ fontFamily: '"Noto Sans Arabic", "Amiri", serif', fontSize: 22, lineHeight: 2.0, color: tpl.textColor, textAlign: 'center', direction: 'rtl', marginBottom: 16, wordBreak: 'break-word' }}>
          {shortArab} <span style={{ fontFamily: 'sans-serif', fontSize: 14, opacity: 0.85, marginRight: 6 }}>۝&nbsp;{verse.number.toLocaleString('ar-EG')}</span>
        </p>

        {/* Divider */}
        <div style={{ width: 72, height: 1.5, background: tpl.divider, margin: '0 auto 14px' }} />

        {/* Translation */}
        {shortTrans && (
          <p style={{ fontSize: 12.5, lineHeight: 1.65, color: tpl.subColor, textAlign: 'center', marginBottom: 18 }}>
            “{shortTrans}”
          </p>
        )}

        {/* Footer */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 10.5, fontWeight: 700, color: tpl.accentColor, letterSpacing: 1.2, textTransform: 'uppercase' }}>
            QS. {surahName} : {verse.number} ({surahNumber}:{verse.number})
          </p>
          <p style={{ fontSize: 9.5, color: tpl.subColor, opacity: 0.75, marginTop: 4 }}>
            NurSalam · Muslim Lifestyle
          </p>
        </div>
      </div>
    </div>
  );
});
QuranCard.displayName = 'QuranCard';
