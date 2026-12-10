import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ToolsIndexPage } from './pages/ToolsIndexPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ArticlesIndexPage } from './pages/ArticlesIndexPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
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
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F5FAF5] dark:bg-[#0B1710] text-[#172B20] dark:text-[#EFF7F1] transition-colors duration-200">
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
          <Route path="/articles" element={<ArticlesIndexPage />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />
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
