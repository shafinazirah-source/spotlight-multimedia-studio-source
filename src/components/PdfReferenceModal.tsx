import React from 'react';
import { BookOpen, ExternalLink, X } from 'lucide-react';
import type { AppLanguage } from '../utils/i18n';
import { soundFX } from '../utils/soundEffects';

interface PdfReferenceModalProps {
  lang?: AppLanguage;
  open: boolean;
  onClose: () => void;
  lessonTitle: string;
  pdfPages: string;
}

export const PdfReferenceModal: React.FC<PdfReferenceModalProps> = ({
  lang = 'en',
  open,
  onClose,
  lessonTitle,
  pdfPages,
}) => {
  if (!open) return null;

  const isMs = lang === 'ms';
  const pdfPath = '/assets/aistudio/multimedia_pdf_77ebf425.pdf';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isMs ? 'Pemapar PDF Buku Teks Asal' : 'Original Textbook PDF Viewer'}
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5 min-w-0">
            <BookOpen className="w-5 h-5 text-indigo-600 shrink-0" />
            <div className="min-w-0">
              <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 truncate">
                Spotlight On Multimedia and Publications — {lessonTitle}
              </h3>
              <p className="text-xs text-slate-500 truncate">
                Jennifer Gipp · {isMs ? 'Rujukan' : 'Reference'} {pdfPages}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={pdfPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {isMs ? 'Buka Tab PDF' : 'Open PDF Tab'}
            </a>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-900"
              aria-label={isMs ? 'Tutup pemapar PDF buku teks' : 'Close textbook PDF viewer'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100">
          <iframe
            src={pdfPath}
            title="Spotlight On Multimedia and Publications Textbook PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
