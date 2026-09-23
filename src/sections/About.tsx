import { useTranslation } from 'react-i18next';
import { Section } from '../components/layout/Section';
import { Container } from '../components/layout/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { ProgressBar } from '../components/ui/ProgressBar';
import { techStack } from '../data/techStack';
import styles from './About.module.css';

type EducationEntry = { years: string; title: string; subtitle: string };
type LanguageEntry = { name: string; level: string; percent: number };

export function About() {
  const { t } = useTranslation();
  const intro = t('about.intro', { returnObjects: true }) as string[];
  const education = t('about.education', { returnObjects: true }) as EducationEntry[];
  const languages = t('about.languages', { returnObjects: true }) as LanguageEntry[];
  const softSkills = t('about.softSkills', { returnObjects: true }) as string[];
  const certificates = t('about.certificates', { returnObjects: true }) as EducationEntry[];

  return (
    <Section id="about" alt>
      <Container>
        <Eyebrow>{t('about.eyebrow')}</Eyebrow>
        <h2 className="t-heading-xl">{t('about.title')}</h2>

        <div className={styles.top}>
          <img src="/images/full_body_bp.jpeg" alt="Benjamin Molnár" className={styles.photo} />

          <Card>
            <Eyebrow>{t('about.introEyebrow')}</Eyebrow>
            <div className={styles.introText}>
              {intro.map((paragraph) => (
                <p key={paragraph} className="t-body-m">{paragraph}</p>
              ))}
            </div>
          </Card>
        </div>

        <div className={styles.grid}>
          <Card>
            <Eyebrow>{t('about.educationEyebrow')}</Eyebrow>
            <ul className={styles.educationList}>
              {education.map((entry) => (
                <li key={entry.years + entry.title} className={styles.educationItem}>
                  <span className="t-mono-s">{entry.years}</span>
                  <div className={styles.educationBar} />
                  <div>
                    <p className="t-heading-s">{entry.title}</p>
                    <p className="t-body-s">{entry.subtitle}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <Eyebrow>{t('about.languagesEyebrow')}</Eyebrow>
            <div className={styles.languageList}>
              {languages.map((lang) => (
                <ProgressBar key={lang.name} label={lang.name} meta={lang.level} percent={lang.percent} />
              ))}
            </div>
            <p className={`${styles.note} t-body-s`}>{t('about.languagesNote')}</p>
          </Card>

          <Card>
            <Eyebrow>{t('about.softSkillsEyebrow')}</Eyebrow>
            <div className={styles.tags}>
              {softSkills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>

            <div className={styles.subsection}>
              <Eyebrow>{t('about.certificatesEyebrow')}</Eyebrow>
              <ul className={styles.educationList}>
                {certificates.map((cert) => (
                  <li key={cert.years + cert.title} className={styles.educationItem}>
                    <span className="t-mono-s">{cert.years}</span>
                    <div className={styles.educationBar} />
                    <div>
                      <p className="t-heading-s">{cert.title}</p>
                      <p className="t-body-s">{cert.subtitle}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Card>


          <Card>
            <Eyebrow>{t('about.techStackEyebrow')}</Eyebrow>

            <p className={`${styles.groupLabel} t-body-s`}>{t('about.techStackLanguages')}</p>
            <div className={styles.tags}>
              {techStack.languages.map((tech) => <Tag key={tech}>{tech}</Tag>)}
            </div>

            <p className={`${styles.groupLabel} t-body-s`}>{t('about.techStackFrameworks')}</p>
            <div className={styles.tags}>
              {techStack.frameworks.map((tech) => <Tag key={tech}>{tech}</Tag>)}
            </div>

            <p className={`${styles.groupLabel} t-body-s`}>{t('about.techStackTools')}</p>
            <div className={styles.tags}>
              {techStack.tools.map((tech) => <Tag key={tech}>{tech}</Tag>)}
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
