import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BottomNav } from './components/BottomNav';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ToolsIndexPage } from './pages/ToolsIndexPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { CategoriesIndexPage } from './pages/CategoriesIndexPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { AboutFounderPage } from './pages/AboutFounderPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { useBookmarks, useTheme } from './utils/bookmarks';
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
  const { bookmarks, isBookmarked, toggleBookmark, clearBookmarks } = useBookmarks();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F3F7FF] dark:bg-[#071426] text-[#102A43] dark:text-[#EFF6FF] transition-colors duration-200">
      <ScrollToTop />
      <AdsterraSocialBar />
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        bookmarksCount={bookmarks.length}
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
              />
            }
          />
          <Route
            path="/tools"
            element={
              <ToolsIndexPage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route
            path="/tools/:slug"
            element={
              <ToolDetailPage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route path="/categories" element={<CategoriesIndexPage />} />
          <Route
            path="/category/:slug"
            element={
              <CategoryPage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route path="/guides" element={<GuidesPage />} />
          <Route
            path="/guides/:slug"
            element={
              <GuideDetailPage
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route
            path="/saved"
            element={
              <SavedToolsPage
                bookmarks={bookmarks}
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
                onClearAll={clearBookmarks}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-founder" element={<AboutFounderPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6">
        <Adsterra320x50 />
      </div>

      <Footer />
      <BottomNav bookmarksCount={bookmarks.length} />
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
