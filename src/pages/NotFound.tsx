import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container } from '../components/layout/Container';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFound() {
  const { t } = useTranslation();

  useDocumentMeta({ title: t('meta.notFoundTitle') });

  return (
    <Container>
      <div style={{ padding: 'var(--s-120) 0', textAlign: 'center' }}>
        <h1 className="t-heading-xl">{t('notFound.title')}</h1>
        <Link to="/" className="t-label-m">
          {t('notFound.back')}
        </Link>
      </div>
    </Container>
  );
}
