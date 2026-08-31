import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { MobileMenu } from './MobileMenu';
import styles from './Navbar.module.css';

const SECTION_IDS = ['home', 'about', 'projects', 'contact'];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const activeId = useScrollSpy(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'sk' ? 'en' : 'sk');
  };

  return (
    <>
      <nav className={styles.navbar}>
        <a href="#home" className={`${styles.logo} t-heading-s`}>
          BM
        </a>

        <ul className={styles.links}>
          {SECTION_IDS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`${styles.link} t-label-m ${activeId === id ? styles.active : ''}`}
              >
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`${styles.langSwitch} t-label-s`}
          onClick={toggleLanguage}
        >
          {i18n.language === 'sk' ? 'EN' : 'SK'}
        </button>

        <button
          type="button"
          className={styles.hamburger}
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <span />
          <span />
        </button>
      </nav>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        sectionIds={SECTION_IDS}
        activeId={activeId}
      />
    </>
  );
}
