import React, { useEffect, useState } from 'react';
import { CheckCircle2, Download, ExternalLink, Share2, Sparkles, X } from 'lucide-react';

export const MONETAG_DIRECT_LINK = 'https://uplcm.com/4/12505959';

export type RewardedExportKind = 'pdf' | 'png' | 'share';

interface RewardedDownloadModalProps {
  kind: RewardedExportKind;
  isExporting: boolean;
  onClose: () => void;
  onExecuteExport: (kind: RewardedExportKind) => Promise<void>;
}

export const RewardedDownloadModal: React.FC<RewardedDownloadModalProps> = ({
  kind,
  isExporting,
  onClose,
  onExecuteExport,
}) => {
  const [phase, setPhase] = useState<'prompt' | 'counting' | 'ready'>('prompt');
  const [secondsLeft, setSecondsLeft] = useState(3);

  // Countdown tick after user opens the Monetag ad link
  useEffect(() => {
    if (phase !== 'counting') return;

    const timer = setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        setPhase('ready');
        if (kind !== 'share') {
          void onExecuteExport(kind);
        }
      } else {
        setSecondsLeft((s) => s - 1);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [phase, secondsLeft, kind, onExecuteExport]);

  const actionLabel =
    kind === 'pdf'
      ? 'PDF डाउनलोड'
      : kind === 'png'
        ? 'HD इमेज (PNG) डाउनलोड'
        : 'WhatsApp / शेअर';

  const handleOpenAdAndStart = () => {
    window.open(MONETAG_DIRECT_LINK, '_blank', 'noopener,noreferrer');
    setSecondsLeft(3);
    setPhase('counting');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => {
        if (!isExporting) onClose();
      }}
    >
      <div
        className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl border border-amber-200 animate-slide-up safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-stone-300 rounded-full mx-auto mb-3 sm:hidden" />

        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-800 to-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-stone-900">
                तुमचा बायोडाटा तयार आहे!
              </h2>
              <p className="text-xs font-medium text-amber-800">{actionLabel}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isExporting}
            className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition disabled:opacity-50"
            aria-label="बंद करा"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {phase === 'prompt' && (
          <div className="flex flex-col gap-3">
            <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 text-xs text-stone-700 leading-relaxed">
              ही सेवा सर्वांसाठी <strong>१००% मोफत</strong> ठेवण्यासाठी खालील बटणावर क्लिक करून
              प्रायोजित जाहिरात पहा. ३ सेकंदांत तुमचा बायोडाटा मोफत डाउनलोड होईल!
            </div>

            <button
              type="button"
              onClick={handleOpenAdAndStart}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-800 to-amber-700 hover:from-red-900 hover:to-amber-800 text-white px-4 py-3.5 text-sm font-bold shadow-md active:scale-[0.99] transition"
            >
              <ExternalLink className="w-4 h-4" />
              जाहिरात पहा आणि मोफत पुढे जा
            </button>
          </div>
        )}

        {phase === 'counting' && (
          <div className="py-4 text-center flex flex-col items-center gap-2.5">
            <div className="w-14 h-14 rounded-full bg-amber-100 border-2 border-amber-600 text-amber-900 font-extrabold text-xl flex items-center justify-center">
              {secondsLeft}
            </div>
            <p className="text-sm font-bold text-stone-800">
              जाहिरात उघडली आहे! कृपया {secondsLeft} सेकंद थांबा...
            </p>
            <p className="text-xs text-stone-500">
              लगेचच तुमचा बायोडाटा डाउनलोड होण्यासाठी तयार होईल.
            </p>
          </div>
        )}

        {phase === 'ready' && (
          <div className="py-2 flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-stone-900">
                {isExporting
                  ? 'बायोडाटा फाईल तयार होत आहे...'
                  : kind === 'share'
                    ? 'अभिनंदन! आता खाली क्लिक करून शेअर करा'
                    : 'डाउनलोड सुरू झाले आहे!'}
              </p>
              <p className="text-xs text-stone-500 mt-0.5">
                {kind === 'share'
                  ? 'WhatsApp किंवा गॅलरीत पाठवण्यासाठी खालील बटण दाबा.'
                  : 'डाउनलोड न दिसल्यास खालील बटणावर पुन्हा क्लिक करा.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void onExecuteExport(kind)}
              disabled={isExporting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-3 text-sm font-bold shadow-sm transition disabled:opacity-60"
            >
              {kind === 'share' ? (
                <Share2 className="w-4 h-4" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isExporting
                ? 'तयार होत आहे...'
                : kind === 'share'
                  ? 'WhatsApp / शेअर करा'
                  : 'पुन्हा डाउनलोड करा'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
