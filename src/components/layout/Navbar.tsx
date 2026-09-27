import { useState } from 'react';
import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { scrollToSection } from '../../utils/scrollToSection';
import { projects } from '../../data/projects';
import { MobileMenu } from './MobileMenu';
import styles from './Navbar.module.css';

const SECTION_IDS = ['home', 'about', 'projects', 'contact'];

function handleSectionClick(id: string, event: MouseEvent) {
  if (window.location.pathname === '/') {
    event.preventDefault();
    scrollToSection(id);
  }
}

export function Navbar() {
  const { t, i18n } = useTranslation();
  const activeId = useScrollSpy(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className={styles.navbar}>
        <Link
          to="/#home"
          className={`${styles.logo} t-heading-s`}
          onClick={(e) => handleSectionClick('home', e)}
        >
          bmlnr.
        </Link>

        <ul className={styles.links}>
          {SECTION_IDS.map((id) => (
            <li key={id} className={id === 'projects' ? styles.hasDropdown : undefined}>
              <Link
                to={`/#${id}`}
                className={`${styles.link} t-label-m ${activeId === id ? styles.active : ''}`}
                onClick={(e) => handleSectionClick(id, e)}
              >
                {t(`nav.${id}`)}
              </Link>

              {id === 'projects' && (
                <div className={styles.dropdown}>
                  <ul className={styles.dropdownCard}>
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <Link to={`/project/${project.slug}`} className="t-body-s">
                          {t(`projects.${project.slug}.title`)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className={styles.navEnd}>
          <div className={styles.langSwitch}>
            <button
              type="button"
              className={`t-label-s ${i18n.language === 'sk' ? styles.langActive : ''}`}
              onClick={() => i18n.changeLanguage('sk')}
            >
              SK
            </button>
            <button
              type="button"
              className={`t-label-s ${i18n.language === 'en' ? styles.langActive : ''}`}
              onClick={() => i18n.changeLanguage('en')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className={styles.hamburger}
            aria-label={t('nav.openMenu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
          </button>
        </div>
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
