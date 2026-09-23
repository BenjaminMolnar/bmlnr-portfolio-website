import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { scrollToSection } from '../../utils/scrollToSection';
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

  const handleClick = (id: string) => (event: MouseEvent) => {
    onClose();
    if (window.location.pathname === '/') {
      event.preventDefault();
      scrollToSection(id);
    }
  };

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
            <Link
              to={`/#${id}`}
              className={`t-heading-m ${activeId === id ? styles.active : ''}`}
              onClick={handleClick(id)}
            >
              {t(`nav.${id}`)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
