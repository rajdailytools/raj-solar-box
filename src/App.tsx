import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ToolsIndexPage } from './pages/ToolsIndexPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { CountryPage } from './pages/CountryPage';
import { CategoryPage } from './pages/CategoryPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { useBookmarks, useCountryPreference, useTheme } from './utils/bookmarks';
import { Adsterra320x50, AdsterraSocialBar } from './components/ads';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();
  const {
    preferredCountry,
    rememberCountry,
    setPreferredCountry,
    setRememberCountry,
    selectAndRememberCountry,
  } = useCountryPreference();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F5FAF5] dark:bg-[#0B1710] text-[#193326] dark:text-[#EFF7F1] transition-colors duration-200">
      <ScrollToTop />
      <AdsterraSocialBar />
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
                bookmarksCount={bookmarks.length}
                preferredCountry={preferredCountry}
                rememberCountry={rememberCountry}
                onSelectCountry={setPreferredCountry}
                onToggleRememberCountry={setRememberCountry}
              />
            }
          />
          <Route
            path="/tools"
            element={
              <ToolsIndexPage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
                preferredCountry={preferredCountry}
              />
            }
          />
          <Route
            path="/tools/:slug"
            element={
              <ToolDetailPage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
                preferredCountry={preferredCountry}
              />
            }
          />
          <Route
            path="/country/:slug"
            element={
              <CountryPage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
                preferredCountry={preferredCountry}
                onSelectAndRememberCountry={selectAndRememberCountry}
              />
            }
          />
          <Route
            path="/category/:slug"
            element={
              <CategoryPage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
                preferredCountry={preferredCountry}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-4">
        <Adsterra320x50 />
      </div>

      <Footer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
