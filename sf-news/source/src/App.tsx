import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Ads from './components/Ads';
import Archive from './components/Archive';
import ArticlePage from './components/ArticlePage';
import AuthorPage from './components/AuthorPage';
import Cursor from './components/Cursor';
import DistrictMap from './components/DistrictMap';
import EditorNote from './components/EditorNote';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Loader from './components/Loader';
import NewsGrid from './components/NewsGrid';
import Newsletter from './components/Newsletter';
import NotFound from './components/NotFound';
import Search from './components/Search';
import Sidebar from './components/Sidebar';
import { useRoute, type Route } from './router';
import { AppProvider } from './store';

function Home({ ready }: { ready: boolean }) {
  return (
    <>
      <Hero ready={ready} />
      <div className="mx-auto mt-14 grid max-w-[1400px] gap-12 px-4 md:px-8 lg:grid-cols-[1fr_330px]">
        <NewsGrid />
        <div className="lg:col-rule lg:pl-10">
          <Sidebar />
        </div>
      </div>
      <div className="mt-20 space-y-20">
        <DistrictMap />
        <EditorNote />
        <Archive />
        <Ads />
        <Newsletter />
      </div>
    </>
  );
}

const pageKey = (r: Route) => (r.name === 'article' ? `a-${r.id}` : r.name);

function Shell() {
  const route = useRoute();
  const [loading, setLoading] = useState(() => {
    try {
      return !window.sessionStorage.getItem('sfn-loaded');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => {
      setLoading(false);
      try {
        window.sessionStorage.setItem('sfn-loaded', '1');
      } catch {
        /* нет sessionStorage — покажем заставку снова при следующем визите */
      }
    }, 2300);
    return () => clearTimeout(t);
  }, [loading]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Перейти к содержанию
      </a>
      <div className="grain" aria-hidden />
      <Cursor />
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <Header />
      <main id="main" className="[perspective:1600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageKey(route)}
            initial={route.name === 'article' ? { opacity: 0, rotateX: -8, y: 40, clipPath: 'inset(0 0 100% 0)' } : { opacity: 0 }}
            animate={{ opacity: 1, rotateX: 0, y: 0, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, rotateY: route.name === 'article' ? 0 : -6, x: -30, transition: { duration: 0.3 } }}
            transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
            style={{ transformOrigin: 'top center' }}
          >
            {route.name === 'home' && <Home ready={!loading} />}
            {route.name === 'article' && <ArticlePage id={route.id} />}
            {route.name === 'author' && <AuthorPage />}
            {route.name === 'notfound' && <NotFound />}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Search />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
