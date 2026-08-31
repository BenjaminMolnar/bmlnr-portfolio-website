import { useTranslation } from 'react-i18next';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import styles from './MobileMenu.module.css';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  sectionIds: string[];
  activeId: string;
};

export function MobileMenu({ open, onClose, sectionIds, activeId }: MobileMenuProps) {
  const { t } = useTranslation();
  useLockBodyScroll(open);

  if (!open) return null;

  return (
    <div className={styles.overlay}>
      <button
        type="button"
        className={styles.close}
        aria-label="Close menu"
        onClick={onClose}
      >
        ×
      </button>

      <ul className={styles.links}>
        {sectionIds.map((id) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`t-heading-m ${activeId === id ? styles.active : ''}`}
              onClick={onClose}
            >
              {t(`nav.${id}`)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
