import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { scrollToSection } from '../../utils/scrollToSection';
import { socials } from '../../data/socials';
import { projects } from '../../data/projects';
import styles from './MobileMenu.module.css';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  sectionIds: string[];
  activeId: string;
};

const CONTACT_EMAIL = 'molnarbenjamin1@gmail.com';

export function MobileMenu({ open, onClose, sectionIds, activeId }: MobileMenuProps) {
  const { t, i18n } = useTranslation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [wasOpen, setWasOpen] = useState(open);

  // keď sa menu zatvorí, zbaľ podzoznam projektov, aby nabudúce začínal zbalený.
  // Robí sa to priamo počas vykresľovania (nie v efekte), takže nevzniká vykreslenie navyše.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) setProjectsOpen(false);
  }

  useLockBodyScroll(open);

  // zatvor menu, ak sa obrazovka rozšíri nad desktopový zlom (otočenie telefónu, zväčšenie okna)
  useEffect(() => {
    if (open && isDesktop) onClose();
  }, [open, isDesktop, onClose]);

  // fokus na "zavrieť" pri otvorení, Escape zatvára, fokus sa vráti tam, odkiaľ prišiel
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  // kým je menu otvorené, zvyšok stránky nesmie byť dosiahnuteľný fokusom/čítačkou
  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;

    if (open) {
      main.setAttribute('inert', '');
    } else {
      main.removeAttribute('inert');
    }
    return () => main.removeAttribute('inert');
  }, [open]);

  if (!open) return null;

  const handleClick = (id: string) => (event: MouseEvent) => {
    onClose();
    if (window.location.pathname === '/') {
      event.preventDefault();
      scrollToSection(id);
    }
  };

  // "Projekty": prvé ťuknutie rozbalí zoznam projektov, druhé (keď je už
  // rozbalený) navuguje na sekciu Projekty presne ako ostatné odkazy
  const handleProjectsClick = (event: MouseEvent) => {
    if (!projectsOpen) {
      event.preventDefault();
      setProjectsOpen(true);
      return;
    }
    handleClick('projects')(event);
  };

  return (
    <div id="mobile-menu" className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.topBar}>
        <span className={`${styles.logo} t-heading-s`}>bmlnr.</span>
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.close}
          aria-label={t('nav.closeMenu')}
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <ul className={styles.links}>
        {sectionIds.map((id, index) => (
          <li key={id}>
            <Link
              to={`/#${id}`}
              className={`t-heading-l ${activeId === id ? styles.active : ''}`}
              onClick={id === 'projects' ? handleProjectsClick : handleClick(id)}
              aria-expanded={id === 'projects' ? projectsOpen : undefined}
            >
              <span className={`${styles.index} t-mono-s`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              {t(`nav.${id}`)}
              {id === 'projects' && (
                <span
                  className={`${styles.chevron} ${projectsOpen ? styles.chevronOpen : ''}`}
                  aria-hidden="true"
                />
              )}
            </Link>

            {id === 'projects' && projectsOpen && (
              <ul className={styles.subLinks}>
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link to={`/project/${project.slug}`} className="t-body-l" onClick={onClose}>
                      {t(`projects.${project.slug}.title`)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>

      <div className={styles.divider} />

      <div className={styles.langSwitch}>
        <button
          type="button"
          className={`t-label-m ${i18n.language === 'sk' ? styles.langActive : ''}`}
          onClick={() => i18n.changeLanguage('sk')}
        >
          SK
        </button>
        <button
          type="button"
          className={`t-label-m ${i18n.language === 'en' ? styles.langActive : ''}`}
          onClick={() => i18n.changeLanguage('en')}
        >
          EN
        </button>
      </div>

      <a href={`mailto:${CONTACT_EMAIL}`} className={`${styles.email} t-mono-m`}>
        {CONTACT_EMAIL}
      </a>

      <ul className={styles.socials}>
        {socials.map((social) => (
          <li key={social.label}>
            <a href={social.url} target="_blank" rel="noopener noreferrer" className="t-label-m">
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
