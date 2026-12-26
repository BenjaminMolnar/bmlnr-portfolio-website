import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Projects } from '../sections/Projects';
import { Contact } from '../sections/Contact';
import { useDocumentMeta, SITE_URL } from '../hooks/useDocumentMeta';

export function Home() {
  const { t } = useTranslation();
  const location = useLocation();

  useDocumentMeta({
    title: t('meta.homeTitle'),
    description: t('meta.homeDescription'),
    canonical: `${SITE_URL}/`,
  });

  useEffect(() => {
    if (!location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [location.hash]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
