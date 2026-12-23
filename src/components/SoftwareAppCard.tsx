import React from 'react';
import { ExternalLink } from 'lucide-react';
import { SOFTWARE_APPS } from '../data/softwareApps';
import { getLocalizedSoftwareApp } from '../data/translationsMsExtras';
import type { ChapterTheme } from '../types/curriculum';
import type { AppLanguage } from '../utils/i18n';
import { ReadAloudButton } from './ReadAloudButton';

interface SoftwareAppCardProps {
  appId: string;
  chapter: ChapterTheme;
  lang?: AppLanguage;
}

const AppVectorLogo: React.FC<{ id: string; accent: string; badgeText: string }> = ({ id, accent, badgeText }) => {
  return (
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-white/20 relative overflow-hidden"
      style={{ backgroundColor: accent }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
      {id === 'canva' ? (
        <span className="font-heading font-extrabold text-white text-lg tracking-tight relative z-10 italic">Ca</span>
      ) : id === 'figma' ? (
        <svg className="w-6 h-6 relative z-10" viewBox="0 0 24 24" fill="none">
          <path d="M8 2h4v6H8a3 3 0 0 1 0-6Z" fill="#F24E1E" />
          <path d="M12 2h4a3 3 0 0 1 0 6h-4V2Z" fill="#FF7262" />
          <path d="M8 8h4v6H8a3 3 0 0 1 0-6Z" fill="#A259FF" />
          <circle cx="15" cy="11" r="3" fill="#1ABCFE" />
          <path d="M8 14h4v3a3 3 0 1 1-4-3Z" fill="#0ACF83" />
        </svg>
      ) : id === 'audacity' ? (
        <svg className="w-7 h-7 relative z-10" viewBox="0 0 24 24" fill="none">
          <path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="3" y="13" width="3.5" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="17.5" y="13" width="3.5" height="6" rx="1.5" fill="#FFFFFF" />
          <path d="M8 16l2-3 2 4 2-3 2 2" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : id === 'capcut' ? (
        <svg className="w-6 h-6 relative z-10" viewBox="0 0 24 24" fill="none">
          <path d="M5 7l14 10M19 7L5 17" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="4" y="5" width="16" height="14" rx="2.5" stroke="#22D3EE" strokeWidth="1.5" />
        </svg>
      ) : id === 'davinci' ? (
        <svg className="w-6 h-6 relative z-10" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="7" r="3.5" fill="#FB7185" />
          <circle cx="7.5" cy="15.5" r="3.5" fill="#38BDF8" />
          <circle cx="16.5" cy="15.5" r="3.5" fill="#34D399" />
        </svg>
      ) : (
        <span className="font-heading font-bold text-white text-base tracking-tight relative z-10">{badgeText}</span>
      )}
    </div>
  );
};

export const SoftwareAppCard: React.FC<SoftwareAppCardProps> = ({ appId, chapter, lang = 'en' }) => {
  const rawApp = SOFTWARE_APPS[appId];
  if (!rawApp) return null;
  const app = getLocalizedSoftwareApp(rawApp, lang);
  const isMs = lang === 'ms';

  const isDark = chapter.isDark;

  return (
    <div
      className={`rounded-xl border p-4 transition-all ${
        isDark
          ? 'bg-[#25164A]/85 border-[#C084FC]/30 text-slate-100'
          : 'bg-white border-slate-200/90 text-slate-900 shadow-xs'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <AppVectorLogo id={app.id} accent={app.accentColor} badgeText={app.badgeText} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-heading font-bold text-base leading-snug">{app.name}</h4>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-medium ${isDark ? 'text-pink-300' : chapter.accentText}`}>
                {app.category}
              </span>
              <ReadAloudButton
                id={`app-${chapter.id}-${app.id}-${lang}`}
                text={`${app.name}, ${app.category}. ${app.usedFor}. ${app.features.join('. ')}. ${isMs ? 'Contoh praktikal' : 'Practical example'}: ${app.practicalExample}`}
                lang={lang}
                iconOnly
                variant={isDark ? 'dark' : 'subtle'}
                preferInstant
              />
            </div>
          </div>

          <p className={`mt-1.5 text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-600'}`}>
            {app.usedFor}
          </p>

          <ul className={`mt-2.5 space-y-1 text-xs list-disc pl-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {app.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>

          <div
            className={`mt-3 pt-3 border-t text-xs space-y-1.5 ${
              isDark ? 'border-[#C084FC]/25 text-slate-300' : 'border-slate-100 text-slate-600'
            }`}
          >
            <div>
              <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                {isMs ? 'Topik Berkaitan: ' : 'Relevant Lesson: '}
              </span>
              <span>{app.relatedTopic}</span>
            </div>
            <div>
              <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                {isMs ? 'Contoh Praktikal: ' : 'Practical Example: '}
              </span>
              <span>{app.practicalExample}</span>
            </div>
            <div className="pt-1">
              <a
                href={app.officialUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 font-bold underline underline-offset-4 ${
                  isDark ? 'text-cyan-300 hover:text-cyan-200' : chapter.accentText
                }`}
              >
                {isMs ? 'Lawati Laman Rasmi' : 'Visit Official Website'}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
