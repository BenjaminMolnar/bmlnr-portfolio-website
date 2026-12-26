import { useEffect, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Container } from '../components/layout/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Tag } from '../components/ui/Tag';
import { Button } from '../components/ui/Button';
import { ProjectImage } from '../components/ui/ProjectImage';
import { Lightbox } from '../components/ui/Lightbox';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useDocumentMeta, SITE_URL } from '../hooks/useDocumentMeta';
import { projects, type Project } from '../data/projects';
import styles from './ProjectDetail.module.css';

type AtAGlanceRow = { label: string; value: string };
type CaseStudySubsection = { heading: string; body: string[] };
type CaseStudyBlock = { heading: string; body?: string[]; subsections?: CaseStudySubsection[] };

// Order and label of the link buttons; a button renders only if its field is filled.
const LINK_BUTTONS: { key: keyof Project['links']; labelKey: string }[] = [
  { key: 'live', labelKey: 'projectDetail.visitLive' },
  { key: 'github', labelKey: 'projectDetail.viewGithub' },
  { key: 'upstream', labelKey: 'project.links.upstream' },
  { key: 'pullRequest', labelKey: 'project.links.pullRequest' },
  { key: 'issue', labelKey: 'project.links.issue' },
];

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const project = projects.find((p) => p.slug === slug);
  // index fotky otvorenej na celú obrazovku, null = zatvorené
  const [openImage, setOpenImage] = useState<number | null>(null);
  // Kto má v systéme vypnuté animácie, tomu sa video nespustí samo; spustí si ho tlačidlom.
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Hook musí byť nad podmieneným returnom; hodnoty sú pripravené aj pre prípad, že projekt neexistuje.
  const projectTitle = project ? t(`projects.${project.slug}.title`) : '';
  const projectSummary = project ? t(`projects.${project.slug}.summary`) : '';

  useDocumentMeta({
    title: projectTitle ? t('meta.projectTitle', { title: projectTitle }) : t('meta.siteName'),
    description: projectSummary,
    canonical: project ? `${SITE_URL}/project/${project.slug}` : undefined,
  });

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

  const linkButtons = LINK_BUTTONS.flatMap(({ key, labelKey }) => {
    const href = project.links[key];
    return href ? [{ key, href, label: t(labelKey) }] : [];
  });

  const galleryImages = project.gallery.map((image) => ({
    src: image.src,
    caption: t(`projects.${project.slug}.gallery.${image.captionKey}`),
  }));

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

            {linkButtons.length > 0 && (
              <div className={styles.actions}>
                {linkButtons.map((link) => (
                  <Button
                    key={link.key}
                    variant={link.key === 'live' ? 'primary' : 'secondary'}
                    href={link.href}
                  >
                    {link.label}
                  </Button>
                ))}
              </div>
            )}

            {project.video && (
              <video
                // key: pri prepnutí na iný projekt sa prehrávač vytvorí nanovo
                key={project.video.src}
                className={styles.video}
                src={project.video.src}
                poster={project.video.poster}
                aria-label={t('projectDetail.video')}
                muted
                loop
                playsInline
                autoPlay={!reduceMotion}
                controls
                preload="metadata"
              />
            )}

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
                  {galleryImages.map((image, index) => (
                    <figure key={image.src} className={styles.galleryItem}>
                      <button
                        type="button"
                        className={styles.galleryButton}
                        aria-label={`${t('projectDetail.lightbox.open')}: ${image.caption}`}
                        onClick={() => setOpenImage(index)}
                      >
                        <ProjectImage src={image.src} className={styles.galleryImage} />
                      </button>
                      <figcaption className="t-body-s">{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
                <Lightbox
                  images={galleryImages}
                  index={openImage}
                  onIndexChange={setOpenImage}
                  onClose={() => setOpenImage(null)}
                />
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
