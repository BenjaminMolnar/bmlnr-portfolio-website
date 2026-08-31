import { useTranslation } from 'react-i18next';
import { Container } from './Container';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <p className="t-body-s">
          Benjamin Molnár © {year} — {t('footer.rights')}
        </p>
      </Container>
    </footer>
  );
}
