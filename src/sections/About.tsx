import { useTranslation } from 'react-i18next';
import { Section } from '../components/layout/Section';
import { Container } from '../components/layout/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Card } from '../components/ui/Card';

export function About() {
  const { t } = useTranslation();

  return (
    <Section id="about" alt>
      <Container>
        <Eyebrow>{t('about.eyebrow')}</Eyebrow>
        <h2 className="t-heading-xl">{t('about.title')}</h2>
        <Card>
          <p className="t-body-m">…</p>
        </Card>
      </Container>
    </Section>
  );
}
