import { useCallback, useEffect, useState } from 'react';
import { CountryCode } from '../types';

const STORAGE_KEY = 'rajsolarbox_bookmarks';
const COUNTRY_PREF_KEY = 'rajsolarbox_country_pref';

const VALID_COUNTRIES: CountryCode[] = [
  'india',
  'usa',
  'uk',
  'canada',
  'australia',
  'germany',
  'france',
  'uae',
  'singapore',
  'japan',
];

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  const toggleBookmark = useCallback((slug: string) => {
    setBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const isBookmarked = useCallback((slug: string) => bookmarks.includes(slug), [bookmarks]);

  const clearBookmarks = useCallback(() => {
    setBookmarks([]);
  }, []);

  return { bookmarks, toggleBookmark, isBookmarked, clearBookmarks };
}

export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('rajsolarbox_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('rajsolarbox_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}

interface StoredCountryPref {
  country: CountryCode | 'all';
  remember: boolean;
}

export function useCountryPreference() {
  const [pref, setPref] = useState<StoredCountryPref>(() => {
    try {
      const raw = localStorage.getItem(COUNTRY_PREF_KEY);
      if (!raw) return { country: 'all', remember: false };
      const parsed = JSON.parse(raw) as Partial<StoredCountryPref>;
      const valid =
        parsed.country === 'all' ||
        (typeof parsed.country === 'string' && VALID_COUNTRIES.includes(parsed.country as CountryCode));
      return {
        country: valid && parsed.remember ? (parsed.country as CountryCode | 'all') : 'all',
        remember: Boolean(parsed.remember),
      };
    } catch {
      return { country: 'all', remember: false };
    }
  });

  useEffect(() => {
    try {
      if (pref.remember) {
        localStorage.setItem(COUNTRY_PREF_KEY, JSON.stringify(pref));
      } else {
        localStorage.removeItem(COUNTRY_PREF_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [pref]);

  const setPreferredCountry = useCallback((country: CountryCode | 'all') => {
    setPref((prev) => ({ ...prev, country }));
  }, []);

  const setRememberCountry = useCallback((remember: boolean) => {
    setPref((prev) => ({ ...prev, remember }));
  }, []);

  const selectAndRememberCountry = useCallback((country: CountryCode | 'all') => {
    setPref({ country, remember: country !== 'all' });
  }, []);

  return {
    preferredCountry: pref.country,
    rememberCountry: pref.remember,
    setPreferredCountry,
    setRememberCountry,
    selectAndRememberCountry,
  };
}
