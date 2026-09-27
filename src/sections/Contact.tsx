import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Section } from '../components/layout/Section';
import { Container } from '../components/layout/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Field } from '../components/ui/Field';
import { Button } from '../components/ui/Button';
import { socials } from '../data/socials';
import styles from './Contact.module.css';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_EMAIL = 'molnarbenjamin1@gmail.com';

export function Contact() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<FormStatus>('idle');
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<string[]>([]);

  const validate = () => {
    const next: string[] = [];
    if (!values.name.trim()) next.push('name');
    if (!EMAIL_RE.test(values.email)) next.push('email');
    if (values.message.trim().length < 10) next.push('message');
    setErrors(next);
    return next.length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const honeypot = (form.elements.namedItem('botcheck') as HTMLInputElement).value;
    if (honeypot) return;

    if (!validate()) return;

    setStatus('submitting');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `Nová správa z bmlnr.com od ${values.name}`,
          ...values,
          botcheck: '',
        }),
      });

      if (!response.ok) throw new Error('submit failed');

      setStatus('success');
      setValues({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id="contact" alt>
      <Container>
        <Eyebrow>{t('contact.eyebrow')}</Eyebrow>
        <h2 className="t-heading-xl">{t('contact.title')}</h2>
        <p className={`${styles.subtitle} t-body-m`}>{t('contact.subtitle')}</p>

        <div className={styles.layout}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="botcheck"
              className={styles.honeypot}
              tabIndex={-1}
              autoComplete="off"
            />

            <Field
              label={t('contact.form.name')}
              name="name"
              required
              placeholder={t('contact.form.namePlaceholder')}
              autoComplete="name"
              autoCapitalize="words"
              enterKeyHint="next"
              value={values.name}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setValues((v) => ({ ...v, name: e.target.value }))
              }
            />
            <Field
              label={t('contact.form.email')}
              name="email"
              type="email"
              required
              placeholder={t('contact.form.emailPlaceholder')}
              autoComplete="email"
              inputMode="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="next"
              value={values.email}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setValues((v) => ({ ...v, email: e.target.value }))
              }
            />
            <Field
              label={t('contact.form.message')}
              name="message"
              as="textarea"
              rows={5}
              required
              placeholder={t('contact.form.messagePlaceholder')}
              enterKeyHint="send"
              value={values.message}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                setValues((v) => ({ ...v, message: e.target.value }))
              }
            />

            <p className={`${styles.requiredNote} t-body-s`}>{t('contact.form.required')}</p>

            <Button type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? t('contact.form.sending') : t('contact.form.submit')}
            </Button>

            <div aria-live="polite">
              {errors.map((field) => (
                <p key={field} className={`${styles.error} t-body-s`}>
                  {t(`contact.form.errors.${field}`)}
                </p>
              ))}

              {status === 'success' && (
                <p className={`${styles.success} t-body-s`}>{t('contact.form.success')}</p>
              )}
              {status === 'error' && (
                <p className={`${styles.error} t-body-s`}>{t('contact.form.error')}</p>
              )}
            </div>
          </form>

          <aside className={styles.info}>
            <Eyebrow>{t('contact.infoEyebrow')}</Eyebrow>

            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.emailLink}>
              <span className={`${styles.itemLabel} t-label-m`}>{t('contact.emailLabel')}</span>
              <span className={`${styles.itemValue} t-mono-m`}>{CONTACT_EMAIL}</span>
            </a>

            <ul className={styles.socials}>
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <span className={`${styles.itemLabel} t-label-m`}>{social.label}</span>
                    <span className={`${styles.itemValue} t-mono-s`}>{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
