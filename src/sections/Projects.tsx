import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Section } from '../components/layout/Section';
import { Container } from '../components/layout/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { ProjectImage } from '../components/ui/ProjectImage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { projects } from '../data/projects';
import styles from './Projects.module.css';

export function Projects() {
  const { t } = useTranslation();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const maxTags = isMobile ? 3 : 5;

  return (
    <Section id="projects">
      <Container>
        <Eyebrow>{t('projects.eyebrow')}</Eyebrow>
        <h2 className="t-heading-xl">{t('projects.title')}</h2>

        <div className={styles.list}>
          {projects.map((project, index) => (
            <Card key={project.slug}>
              <article className={styles.project}>
                <ProjectImage src={project.cover} className={styles.cover} />

                <div className={styles.body}>
                  <p className={`${styles.meta} t-mono-s`}>
                    {String(index + 1).padStart(2, '0')} · {project.year} ·{' '}
                    {t(`projects.status.${project.status}`)}
                  </p>

                  <h3 className="t-heading-l">{t(`projects.${project.slug}.title`)}</h3>

                  <p className={`${styles.summary} t-body-m`}>
                    {t(`projects.${project.slug}.summary`)}
                  </p>

                  <div className={styles.tags}>
                    {project.tech.slice(0, maxTags).map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                    {project.tech.length > maxTags && (
                      <span className={`${styles.moreTag} t-label-s`}>
                        +{project.tech.length - maxTags}
                      </span>
                    )}
                  </div>

                  <div className={styles.actions}>
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.details} ${styles.aboveStretch} t-label-m`}
                      >
                        {t('projects.visitWebsite')} →
                      </a>
                    )}
                    <Link
                      to={`/project/${project.slug}`}
                      className={`${styles.details} ${styles.stretched} t-label-m`}
                    >
                      {t('projects.viewDetails')} →
                    </Link>
                  </div>
                </div>
              </article>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
