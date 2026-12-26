import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { useEffect, useState } from 'react';
import type { Language } from './assessments';

const key = 'stride.preferences.v1';

interface Preferences {
  language: Language;
  saved: string[];
}

export function usePreferences() {
  const [prefs, setPrefs] = useState<Preferences>(() => ({
    language: getLocales()[0]?.languageCode === 'zh' ? 'zh' : 'en',
    saved: [],
  }));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(key)
      .then((value) => {
        if (!value || !active) return;
        const { language, saved } = JSON.parse(value);
        if ((language === 'en' || language === 'zh') && Array.isArray(saved)) {
          setPrefs({ language, saved });
        }
      })
      .catch(() => {
        // Storage can be unavailable in a private browser. Keep session defaults.
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (ready)
      AsyncStorage.setItem(key, JSON.stringify(prefs)).catch(() => {
        console.warn('Stride could not save preferences on this device.');
      });
  }, [prefs, ready]);

  function toggleSaved(id: string) {
    setPrefs((current) => ({
      ...current,
      saved: current.saved.includes(id)
        ? current.saved.filter((value) => value !== id)
        : [...current.saved, id],
    }));
  }

  return {
    ...prefs,
    ready,
    toggleSaved,
    setLanguage: (language: Language) => setPrefs((current) => ({ ...current, language })),
  };
}
