import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { ProjectImage } from './ProjectImage';
import styles from './Lightbox.module.css';

export type LightboxImage = { src: string; caption: string };

type LightboxProps = {
  images: LightboxImage[];
  // index of the open image, null = closed
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export function Lightbox({ images, index, onIndexChange, onClose }: LightboxProps) {
  const { t } = useTranslation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const count = images.length;

  useLockBodyScroll(open);

  // listovanie dookola: za poslednou fotkou nasleduje prvá
  const showPrevious = () => index !== null && onIndexChange((index - 1 + count) % count);
  const showNext = () => index !== null && onIndexChange((index + 1) % count);

  // klávesnica: Escape zatvára, šípky listujú
  useEffect(() => {
    if (index === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (count > 1 && event.key === 'ArrowLeft') onIndexChange((index - 1 + count) % count);
      if (count > 1 && event.key === 'ArrowRight') onIndexChange((index + 1) % count);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [index, count, onClose, onIndexChange]);

  // fokus na "zavrieť" pri otvorení, po zatvorení sa vráti na fotku, z ktorej prišiel;
  // zvyšok stránky medzitým nie je dosiahnuteľný fokusom/čítačkou
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const main = document.getElementById('main-content');
    main?.setAttribute('inert', '');

    return () => {
      main?.removeAttribute('inert');
      previouslyFocused?.focus();
    };
  }, [open]);

  if (index === null) return null;

  const image = images[index];

  return createPortal(
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      // klik na tmavé pozadie (nie na fotku ani tlačidlá) zatvára
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeButtonRef}
        type="button"
        className={styles.close}
        aria-label={t('projectDetail.lightbox.close')}
        onClick={onClose}
      >
        ×
      </button>

      {count > 1 && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.previous}`}
          aria-label={t('projectDetail.lightbox.previous')}
          onClick={showPrevious}
        >
          <span className={styles.chevron} aria-hidden="true" />
        </button>
      )}

      <figure className={styles.figure}>
        <ProjectImage key={image.src} src={image.src} className={styles.image} />
        <figcaption className={`${styles.caption} t-body-s`}>
          {image.caption}
          {count > 1 && (
            <span className={`${styles.counter} t-mono-s`}>
              {index + 1} / {count}
            </span>
          )}
        </figcaption>
      </figure>

      {count > 1 && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          aria-label={t('projectDetail.lightbox.next')}
          onClick={showNext}
        >
          <span className={styles.chevron} aria-hidden="true" />
        </button>
      )}
    </div>,
    document.body,
  );
}
