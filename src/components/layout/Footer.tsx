import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { scrollToSection } from '../../utils/scrollToSection';
import { Container } from './Container';
import styles from './Footer.module.css';

function handleHomeClick(event: MouseEvent) {
  if (window.location.pathname === '/') {
    event.preventDefault();
    scrollToSection('home');
  }
}

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.row}>
          <Link to="/#home" className={`${styles.logo} t-heading-s`} onClick={handleHomeClick}>
            bmlnr.
          </Link>

          <p className="t-body-s">
            © {year} Benjamin Molnár — {t('footer.rights')}
          </p>

          <Link to="/#home" className={`${styles.backToTop} t-label-s`} onClick={handleHomeClick}>
            {t('footer.backToTop')} ↑
          </Link>
        </div>
      </Container>
    </footer>
  );
}

