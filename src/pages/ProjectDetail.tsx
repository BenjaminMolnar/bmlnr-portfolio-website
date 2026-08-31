import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Container } from '../components/layout/Container';
import { Tag } from '../components/ui/Tag';
import { projects } from '../data/projects';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Container>
          <div style={{ paddingTop: 'var(--s-120)', paddingBottom: 'var(--s-80)' }}>
            <Link to="/" className="t-label-m">
              ← {t('nav.home')}
            </Link>

            <h1 className="t-display-l">
              {t(`projects.${project.slug}.title`, { defaultValue: project.slug })}
            </h1>
            <p className="t-mono-s">{project.year}</p>
            <p className="t-body-l">
              {t(`projects.${project.slug}.summary`, { defaultValue: '' })}
            </p>

            <div style={{ display: 'flex', gap: 'var(--s-8)', marginTop: 'var(--s-16)' }}>
              {project.tech.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
