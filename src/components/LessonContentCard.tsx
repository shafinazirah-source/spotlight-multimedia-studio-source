import React from 'react';
import {
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import type { ChapterTheme, LessonData } from '../types/curriculum';
import { UI_COPY, type AppLanguage } from '../utils/i18n';
import { SoftwareAppCard } from './SoftwareAppCard';
import { ReadAloudButton } from './ReadAloudButton';
import { soundFX } from '../utils/soundEffects';

interface LessonContentCardProps {
  lang: AppLanguage;
  chapter: ChapterTheme;
  lesson: LessonData;
  isCompleted: boolean;
  audioEnabled: boolean;
  soundVolume?: number;
  onMarkComplete: (lessonId: string) => void;
  onOpenPdf: () => void;
}

export const LessonContentCard: React.FC<LessonContentCardProps> = ({
  lang,
  chapter,
  lesson,
  isCompleted,
  audioEnabled,
  soundVolume = 0.85,
  onMarkComplete,
  onOpenPdf,
}) => {
  const t = UI_COPY[lang];
  const isMs = lang === 'ms';

  const lessonOverviewSpeech = `${lesson.number}: ${lesson.title}. ${lesson.subtitle}. ${lesson.simpleExplanation}`;
  const objectivesSpeech = `${t.learningObjectives}. ${lesson.objectives.join('. ')}`;
  const textbookFullSpeech = [
    `${t.originalTextbookNotes}. ${lesson.originalTextbook.summary}`,
    ...lesson.originalTextbook.sections.map((s) => `${s.heading}. ${s.bullets.join('. ')}`),
    ...lesson.originalTextbook.callouts.map((c) => `${c.type}: ${c.text}`),
  ].join(' ');
  const vocabSpeech = lesson.keyTerms.map((k) => `${k.term}: ${k.definition}`).join('. ');
  const tipsSpeech = lesson.originalTextbook.callouts.map((c) => `${c.type}: ${c.text}`).join('. ');
  const additionalFullSpeech = [
    `${t.additionalLearningNotes}.`,
    `${t.whatItMeans}. ${lesson.additionalNotes.whatItMeans}`,
    `${t.whyImportant}. ${lesson.additionalNotes.whyItMatters}`,
    `${t.howItWorks}. ${lesson.additionalNotes.howItWorks}`,
    `${t.itsPurpose}. ${lesson.additionalNotes.purpose}`,
    `${t.whereUsed}. ${lesson.additionalNotes.whereItIsUsed}`,
    `${t.practicalSteps}. ${lesson.additionalNotes.practicalApplications.join('. ')}`,
  ].join(' ');

  return (
    <div className="space-y-6">
      {/* 4. Lesson Content */}
      <section
        aria-label={t.easyOverview}
        className="rounded-2xl border border-slate-200 bg-white/95 p-5 sm:p-6 shadow-sm text-slate-900 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="min-w-0 flex-1">
            <div className={`text-xs font-bold ${chapter.accentText}`}>
              {lesson.number} · {lesson.pdfPages}
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 mt-1">
              {lesson.title}
            </h2>
            <p className="text-sm mt-1.5 leading-relaxed text-slate-600">
              {lesson.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <ReadAloudButton
              id={`lesson-main-${lesson.id}-${lang}`}
              text={lessonOverviewSpeech}
              lang={lang}
              audioEnabled={audioEnabled}
              volume={soundVolume}
              size="sm"
              label={t.listenBunga}
            />

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenPdf();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {t.originalPdf}
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playSuccess();
                onMarkComplete(lesson.id);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                isCompleted
                  ? 'bg-emerald-600 text-white'
                  : `${chapter.accentBg} ${chapter.accentHoverBg} text-white`
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted ? t.completed : t.markComplete}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/75 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading font-bold text-sm text-slate-900">{t.easyOverview}</h3>
              <ReadAloudButton
                id={`lesson-overview-${lesson.id}-${lang}`}
                text={`${t.easyOverview}. ${lesson.simpleExplanation}`}
                lang={lang}
                audioEnabled={audioEnabled}
                volume={soundVolume}
                variant="subtle"
              />
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-800">
              {lesson.simpleExplanation}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/75 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading font-bold text-sm text-slate-900">{t.learningObjectives}</h3>
              <ReadAloudButton
                id={`lesson-objectives-${lesson.id}-${lang}`}
                text={objectivesSpeech}
                lang={lang}
                audioEnabled={audioEnabled}
                volume={soundVolume}
                variant="subtle"
              />
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm list-disc pl-4 text-slate-700 leading-relaxed">
              {lesson.objectives.map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Original Textbook Notes */}
      <section
        aria-label={t.originalTextbookNotes}
        className="rounded-2xl border border-slate-200 bg-white/95 p-5 sm:p-6 shadow-sm text-slate-900 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900">
              {t.originalTextbookNotes}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Jennifer Gipp, “Spotlight On Multimedia and Publications” · {lesson.pdfPages}
            </p>
          </div>
          <ReadAloudButton
            id={`lesson-textbook-all-${lesson.id}-${lang}`}
            text={textbookFullSpeech}
            lang={lang}
            audioEnabled={audioEnabled}
            volume={soundVolume}
            size="sm"
            preferInstant
            label={isMs ? 'Dengar Semua Nota' : 'Listen All Notes'}
          />
        </div>

        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 flex items-start justify-between gap-3">
          <p className="text-sm leading-relaxed text-slate-800 flex-1">
            {lesson.originalTextbook.summary}
          </p>
          <ReadAloudButton
            id={`lesson-textbook-summary-${lesson.id}-${lang}`}
            text={lesson.originalTextbook.summary}
            lang={lang}
            audioEnabled={audioEnabled}
            volume={soundVolume}
            iconOnly
            variant="subtle"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {lesson.originalTextbook.sections.map((sec, sIdx) => (
            <div
              key={sec.heading}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <h3 className="font-heading font-bold text-base text-slate-900">{sec.heading}</h3>
                <ReadAloudButton
                  id={`lesson-sec-${lesson.id}-${sIdx}-${lang}`}
                  text={`${sec.heading}. ${sec.bullets.join('. ')}`}
                  lang={lang}
                  audioEnabled={audioEnabled}
                  volume={soundVolume}
                  iconOnly
                  variant="subtle"
                  preferInstant
                />
              </div>
              <ul className="space-y-2 text-sm leading-relaxed list-disc pl-4 text-slate-700">
                {sec.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h3 className="font-heading font-bold text-sm text-slate-900">{t.keyVocab}</h3>
              <ReadAloudButton
                id={`lesson-vocab-${lesson.id}-${lang}`}
                text={`${t.keyVocab}. ${vocabSpeech}`}
                lang={lang}
                audioEnabled={audioEnabled}
                volume={soundVolume}
                variant="subtle"
                preferInstant
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {lesson.keyTerms.map((kt) => (
                <div key={kt.term} className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="font-heading font-bold text-sm text-slate-900">{kt.term}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{kt.definition}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading font-bold text-sm text-slate-900">{t.textbookTips}</h3>
              {lesson.originalTextbook.callouts.length > 0 && (
                <ReadAloudButton
                  id={`lesson-tips-${lesson.id}-${lang}`}
                  text={`${t.textbookTips}. ${tipsSpeech}`}
                  lang={lang}
                  audioEnabled={audioEnabled}
                  volume={soundVolume}
                  variant="subtle"
                  preferInstant
                />
              )}
            </div>
            {lesson.originalTextbook.callouts.map((c, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950"
              >
                <div className="font-heading font-bold mb-1">{c.type}</div>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Additional Learning Notes */}
      <section
        aria-label={t.additionalLearningNotes}
        className="rounded-2xl border border-slate-200 bg-white/95 p-5 sm:p-6 shadow-sm text-slate-900 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900">
              {t.additionalLearningNotes}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {t.additionalNotesSub} {lesson.title}.
            </p>
          </div>
          <ReadAloudButton
            id={`lesson-add-all-${lesson.id}-${lang}`}
            text={additionalFullSpeech}
            lang={lang}
            audioEnabled={audioEnabled}
            volume={soundVolume}
            size="sm"
            preferInstant
            label={isMs ? 'Dengar Semua' : 'Listen All'}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'means', title: t.whatItMeans, text: lesson.additionalNotes.whatItMeans },
            { key: 'why', title: t.whyImportant, text: lesson.additionalNotes.whyItMatters },
            { key: 'how', title: t.howItWorks, text: lesson.additionalNotes.howItWorks },
            { key: 'purpose', title: t.itsPurpose, text: lesson.additionalNotes.purpose },
          ].map((block) => (
            <div key={block.title} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h3 className="font-heading font-bold text-sm text-slate-900">{block.title}</h3>
                <ReadAloudButton
                  id={`lesson-add-${block.key}-${lesson.id}-${lang}`}
                  text={`${block.title}. ${block.text}`}
                  lang={lang}
                  audioEnabled={audioEnabled}
                  volume={soundVolume}
                  iconOnly
                  variant="subtle"
                  preferInstant
                />
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{block.text}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h3 className="font-heading font-bold text-sm text-slate-900">{t.whereUsed}</h3>
              <ReadAloudButton
                id={`lesson-add-where-${lesson.id}-${lang}`}
                text={`${t.whereUsed}. ${lesson.additionalNotes.whereItIsUsed}`}
                lang={lang}
                audioEnabled={audioEnabled}
                volume={soundVolume}
                iconOnly
                variant="subtle"
                preferInstant
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-700">
              {lesson.additionalNotes.whereItIsUsed}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="font-heading font-bold text-sm text-slate-900">{t.practicalSteps}</h3>
              <ReadAloudButton
                id={`lesson-add-steps-${lesson.id}-${lang}`}
                text={`${t.practicalSteps}. ${lesson.additionalNotes.practicalApplications.join('. ')}`}
                lang={lang}
                audioEnabled={audioEnabled}
                volume={soundVolume}
                iconOnly
                variant="subtle"
                preferInstant
              />
            </div>
            <ul className="space-y-1.5 text-sm list-disc pl-5 text-slate-700">
              {lesson.additionalNotes.practicalApplications.map((pa, idx) => (
                <li key={idx}>{pa}</li>
              ))}
            </ul>
          </div>
        </div>

        {lesson.realLifeExamples.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lesson.realLifeExamples.map((ex, eIdx) => (
              <div key={ex.title} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className={`text-xs font-semibold ${chapter.accentText}`}>{ex.context}</div>
                    <h3 className="font-heading font-bold text-base mt-0.5 text-slate-900">{ex.title}</h3>
                  </div>
                  <ReadAloudButton
                    id={`lesson-ex-${lesson.id}-${eIdx}-${lang}`}
                    text={`${ex.context}. ${ex.title}. ${ex.description}`}
                    lang={lang}
                    audioEnabled={audioEnabled}
                    volume={soundVolume}
                    iconOnly
                    variant="subtle"
                    preferInstant
                  />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{ex.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export const RecommendedSoftwareSection: React.FC<{
  lang: AppLanguage;
  chapter: ChapterTheme;
  lesson: LessonData;
}> = ({ lang, chapter, lesson }) => {
  const t = UI_COPY[lang];
  return (
    <section
      aria-label={t.appsTitle}
      className="rounded-2xl border border-slate-200 bg-white/95 p-5 sm:p-6 shadow-sm text-slate-900 space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900">
            {t.appsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {t.appsSub} {lesson.number}: {lesson.title}.
          </p>
        </div>
        <ReadAloudButton
          id={`lesson-apps-${lesson.id}-${lang}`}
          text={`${t.appsTitle}. ${t.appsSub} ${lesson.number}: ${lesson.title}.`}
          lang={lang}
          size="sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lesson.recommendedAppIds.map((appId) => (
          <SoftwareAppCard key={appId} appId={appId} chapter={chapter} lang={lang} />
        ))}
      </div>
    </section>
  );
};
