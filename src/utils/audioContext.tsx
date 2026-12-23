import React, { createContext, useContext } from 'react';
import type { AppLanguage } from './i18n';

export interface AudioSettingsValue {
  audioEnabled: boolean;
  volume: number;
  lang: AppLanguage;
}

const AudioSettingsContext = createContext<AudioSettingsValue>({
  audioEnabled: true,
  volume: 0.85,
  lang: 'en',
});

export const AudioSettingsProvider: React.FC<{
  value: AudioSettingsValue;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <AudioSettingsContext.Provider value={value}>
    {children}
  </AudioSettingsContext.Provider>
);

export function useAudioSettings(): AudioSettingsValue {
  return useContext(AudioSettingsContext);
}
