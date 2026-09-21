import { useTranslation } from 'react-i18next';
import { Section } from '../components/layout/Section';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { useTypewriter } from '../hooks/useTypewriter';
import styles from './Hero.module.css';

export function Hero() {
  const { t, i18n } = useTranslation();
  const roles = t('hero.roles', { returnObjects: true }) as string[];
  const role = useTypewriter(roles);
  const cvHref = i18n.language === 'sk' ? '/cv/benjamin-molnar-cv-sk.pdf' : '/cv/benjamin-molnar-cv-en.pdf';

  return (
    <Section id="home">
      <Container>
        <div className={styles.layout}>
          <div className={styles.hero}>
            <p className={`${styles.status} t-label-s`}>{t('hero.status')}</p>
            <h1 className="t-display-xl">Benjamin Molnár</h1>
            <p className={`${styles.role} t-heading-m`}>
              {role}
              <span className={styles.caret} aria-hidden="true" />
            </p>
            <p className={`${styles.lead} t-body-l`}>{t('hero.lead')}</p>

            <div className={styles.actions}>
              <Button href="#projects">{t('hero.cta.projects')}</Button>
              <Button variant="secondary" href={cvHref}>
                {t('hero.cta.cv')}
              </Button>
            </div>
          </div>

          <img
            src="/images/profile_half.jpg"
            alt="Benjamin Molnár"
            className={styles.photo}
            width={400}
            height={400}
          />
        </div>
      </Container>
    </Section>
  );
}
