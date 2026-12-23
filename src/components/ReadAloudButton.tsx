import React, { useEffect, useState } from 'react';
import { Loader2, Pause, Play, Square, Volume2 } from 'lucide-react';
import type { AppLanguage } from '../utils/i18n';
import { useAudioSettings } from '../utils/audioContext';
import { soundFX } from '../utils/soundEffects';
import {
  getVoiceSnapshot,
  pauseVoicePlayback,
  resumeVoicePlayback,
  speakTextWithBunga,
  stopVoicePlayback,
  subscribeVoiceState,
  unlockAudioPlayback,
  type VoiceSnapshot,
} from '../utils/voiceAssistant';

interface ReadAloudButtonProps {
  id: string;
  text: string;
  lang?: AppLanguage;
  audioEnabled?: boolean;
  volume?: number;
  label?: string;
  iconOnly?: boolean;
  variant?: 'light' | 'subtle' | 'hero' | 'dark';
  size?: 'xs' | 'sm';
  preferInstant?: boolean;
  className?: string;
  onAudioDisabledClick?: () => void;
}

export const ReadAloudButton: React.FC<ReadAloudButtonProps> = ({
  id,
  text,
  lang: langProp,
  audioEnabled: audioEnabledProp,
  volume: volumeProp,
  label,
  iconOnly = false,
  variant = 'light',
  size = 'xs',
  preferInstant = false,
  className = '',
}) => {
  const ctx = useAudioSettings();
  const lang = langProp ?? ctx.lang;
  const audioEnabled = audioEnabledProp ?? ctx.audioEnabled;
  const volume = volumeProp ?? ctx.volume;
  const isMs = lang === 'ms';

  const [snapshot, setSnapshot] = useState<VoiceSnapshot>(() => getVoiceSnapshot());

  useEffect(() => {
    return subscribeVoiceState(setSnapshot);
  }, []);

  const isThis = snapshot.activeKey === id;
  const status = isThis ? snapshot.status : 'idle';
  const isLoading = status === 'loading';
  const isPlaying = status === 'playing';
  const isPaused = status === 'paused';

  const handlePrimaryClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    unlockAudioPlayback();
    soundFX.playClick();

    if (isPlaying) {
      pauseVoicePlayback();
      return;
    }

    if (isPaused) {
      resumeVoicePlayback();
      return;
    }

    if (!audioEnabled) return;

    const clean = text.trim();
    if (!clean) return;

    void speakTextWithBunga(clean, {
      key: id,
      volume: volume > 0 ? volume : 0.88,
      languageHint: lang === 'ms' ? 'ms' : 'en',
      preferInstant,
    });
  };

  const handleStopClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundFX.playClick();
    stopVoicePlayback();
  };

  const paddingClass =
    size === 'sm'
      ? iconOnly
        ? 'p-2'
        : 'px-3 py-1.5 text-xs'
      : iconOnly
        ? 'p-1.5'
        : 'px-2.5 py-1 text-[11px]';

  const idleVariantClass =
    variant === 'hero'
      ? 'bg-white/20 hover:bg-white/30 text-white border-white/35 backdrop-blur-xs'
      : variant === 'dark'
        ? 'bg-indigo-900/75 hover:bg-indigo-800 text-cyan-200 border-cyan-400/35'
        : variant === 'subtle'
          ? 'bg-white/85 hover:bg-white text-purple-800 border-purple-200/80'
          : 'bg-purple-50/90 hover:bg-purple-100 text-purple-900 border-purple-200';

  const activeVariantClass =
    variant === 'hero'
      ? 'bg-white text-purple-900 border-white shadow-xs'
      : variant === 'dark'
        ? 'bg-cyan-400 text-slate-950 border-cyan-300'
        : 'bg-rose-600 text-white border-rose-600 shadow-xs';

  const pausedVariantClass =
    variant === 'hero'
      ? 'bg-amber-200 text-amber-950 border-amber-300'
      : 'bg-amber-100 text-amber-900 border-amber-300';

  const stateClass = isPlaying || isLoading
    ? activeVariantClass
    : isPaused
      ? pausedVariantClass
      : idleVariantClass;

  const stopBtnClass =
    variant === 'hero'
      ? 'bg-white/20 hover:bg-white/35 text-white border-white/40'
      : variant === 'dark'
        ? 'bg-slate-800 hover:bg-slate-700 text-rose-300 border-rose-400/40'
        : 'bg-white hover:bg-rose-50 text-rose-700 border-slate-300';

  const defaultIdleLabel = label ?? (isMs ? 'Dengar' : 'Listen');
  const buttonText = isLoading
    ? isMs
      ? 'Memuat...'
      : 'Loading...'
    : isPlaying
      ? isMs
        ? 'Jeda'
        : 'Pause'
      : isPaused
        ? isMs
          ? 'Sambung'
          : 'Resume'
        : defaultIdleLabel;

  const disabled = !audioEnabled && !isThis;
  const titleText = disabled
    ? isMs
      ? 'Audio dimatikan. Hidupkan Audio untuk mendengar.'
      : 'Audio is OFF. Turn Audio ON to listen.'
    : isPlaying
      ? isMs
        ? 'Jeda penerangan suara'
        : 'Pause audio explanation'
      : isPaused
        ? isMs
          ? 'Sambung penerangan suara'
          : 'Resume audio explanation'
        : isMs
          ? 'Dengar penerangan bahagian ini'
          : 'Listen to this section aloud';

  const hasNotice = snapshot.noticeKey === id && Boolean(snapshot.notice);
  const noticeText =
    snapshot.notice === 'autoplayBlocked'
      ? isMs
        ? 'Tekan semula untuk audio'
        : 'Tap again for audio'
      : snapshot.notice === 'rateLimited'
        ? isMs
          ? 'Suara sebentar lagi'
          : 'Try again shortly'
        : isMs
          ? 'Suara BM tiada'
          : 'BM voice busy';

  return (
    <span className={`inline-flex items-center gap-1 shrink-0 ${className}`}>
      <button
        type="button"
        onClick={handlePrimaryClick}
        disabled={disabled}
        title={titleText}
        aria-label={titleText}
        aria-pressed={isPlaying || isLoading}
        aria-busy={isLoading}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border font-bold whitespace-nowrap transition-all active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed ${paddingClass} ${stateClass}`}
      >
        {isLoading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
        ) : isPlaying ? (
          <Pause className="w-3.5 h-3.5 shrink-0" />
        ) : isPaused ? (
          <Play className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 shrink-0" />
        )}
        {!iconOnly && <span>{buttonText}</span>}
      </button>

      {(isPlaying || isPaused || isLoading) && (
        <button
          type="button"
          onClick={handleStopClick}
          title={isMs ? 'Hentikan audio' : 'Stop audio'}
          aria-label={isMs ? 'Hentikan audio' : 'Stop audio'}
          className={`inline-flex items-center justify-center rounded-lg border transition-colors ${
            size === 'sm' ? 'p-1.5' : 'p-1'
          } ${stopBtnClass}`}
        >
          <Square className="w-3 h-3 shrink-0" />
        </button>
      )}

      {hasNotice && !isPlaying && !isLoading && (
        <span
          role="status"
          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md border whitespace-nowrap ${
            variant === 'hero' || variant === 'dark'
              ? 'bg-amber-200/95 text-amber-950 border-amber-300'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}
        >
          {noticeText}
        </span>
      )}
    </span>
  );
};
