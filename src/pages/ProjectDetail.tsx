import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Container } from '../components/layout/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Tag } from '../components/ui/Tag';
import { Button } from '../components/ui/Button';
import { projects } from '../data/projects';
import styles from './ProjectDetail.module.css';

type AtAGlanceRow = { label: string; value: string };
type CaseStudySubsection = { heading: string; body: string[] };
type CaseStudyBlock = { heading: string; body?: string[]; subsections?: CaseStudySubsection[] };

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const atAGlance = t(`projects.${project.slug}.atAGlance`, {
    returnObjects: true,
    defaultValue: [],
  }) as AtAGlanceRow[];

  const blocks = t(`projects.${project.slug}.caseStudy.blocks`, {
    returnObjects: true,
    defaultValue: [],
  }) as CaseStudyBlock[];

  const meta = [
    { label: t('projectDetail.role'), value: t(`projects.${project.slug}.role`) },
    { label: t('projectDetail.timeline'), value: t(`projects.${project.slug}.timeline`) },
    { label: t('projectDetail.team'), value: t(`projects.${project.slug}.team`) },
    { label: t('projectDetail.status'), value: t(`projects.status.${project.status}`) },
  ];

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>
      <Navbar />
      <main id="main-content">
        <Container>
          <div className={styles.page}>
            <Link to="/" className={`${styles.back} t-label-m`}>
              ← {t('projectDetail.back')}
            </Link>

            <Eyebrow>
              {t(`projects.status.${project.status}`)} · {project.year}
            </Eyebrow>
            <h1 className="t-display-l">{t(`projects.${project.slug}.title`)}</h1>

            <dl className={styles.meta}>
              {meta.map((field) => (
                <div key={field.label} className={styles.metaField}>
                  <dt className="t-eyebrow">{field.label}</dt>
                  <dd className="t-body-m">{field.value}</dd>
                </div>
              ))}
            </dl>

            <p className={`${styles.lead} t-body-l`}>{t(`projects.${project.slug}.lead`)}</p>

            <div className={styles.tags}>
              {project.tech.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>

            {(project.links.live || project.links.github) && (
              <div className={styles.actions}>
                {project.links.live && (
                  <Button href={project.links.live}>{t('projectDetail.visitLive')}</Button>
                )}
                {project.links.github && (
                  <Button variant="secondary" href={project.links.github}>
                    {t('projectDetail.viewGithub')}
                  </Button>
                )}
              </div>
            )}

            <img src={project.cover} alt="" className={styles.cover} />

            {atAGlance.length > 0 && (
              <section className={styles.section}>
                <Eyebrow>{t('projectDetail.atAGlanceEyebrow')}</Eyebrow>
                <dl className={styles.glance}>
                  {atAGlance.map((row) => (
                    <div key={row.label} className={styles.glanceRow}>
                      <dt className="t-label-m">{row.label}</dt>
                      <dd className="t-body-m">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {blocks.length > 0 && (
              <section className={styles.section}>
                {blocks.map((block) => (
                  <div key={block.heading} className={styles.block}>
                    <h2 className="t-heading-l">{block.heading}</h2>

                    {block.subsections?.map((sub) => (
                      <div key={sub.heading} className={styles.subsection}>
                        <h3 className="t-heading-m">{sub.heading}</h3>
                        {sub.body.map((paragraph) => (
                          <p key={paragraph} className="t-body-m">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    ))}

                    {block.body?.map((paragraph) => (
                      <p key={paragraph} className="t-body-m">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </section>
            )}

            {project.gallery.length > 0 && (
              <section className={styles.section}>
                <Eyebrow>{t('projectDetail.galleryEyebrow')}</Eyebrow>
                <div className={styles.gallery}>
                  {project.gallery.map((image) => (
                    <figure key={image.src} className={styles.galleryItem}>
                      <img src={image.src} alt="" />
                      <figcaption className="t-body-s">
                        {t(`projects.${project.slug}.gallery.${image.captionKey}`)}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            <div className={styles.nextWrap}>
              <Link to={`/project/${nextProject.slug}`} className={styles.nextProject}>
                <span className="t-label-s">{t('projectDetail.nextProject')}</span>
                <span className="t-heading-m">
                  {t(`projects.${nextProject.slug}.title`)} →
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
