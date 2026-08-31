import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Section } from '../components/layout/Section';
import { Container } from '../components/layout/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { projects } from '../data/projects';
import styles from './Projects.module.css';

export function Projects() {
  const { t } = useTranslation();

  return (
    <Section id="projects">
      <Container>
        <Eyebrow>{t('projects.eyebrow')}</Eyebrow>
        <h2 className="t-heading-xl">{t('projects.title')}</h2>

        <div className={styles.grid}>
          {projects.map((project) => (
            <Link key={project.slug} to={`/project/${project.slug}`}>
              <Card>
                <h3 className="t-heading-m">
                  {t(`projects.${project.slug}.title`, { defaultValue: project.slug })}
                </h3>
                <p className="t-body-s">
                  {t(`projects.${project.slug}.summary`, { defaultValue: '' })}
                </p>
                <div className={styles.tags}>
                  {project.tech.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
