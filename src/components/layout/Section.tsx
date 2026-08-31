import type { ReactNode } from 'react';
import styles from './Section.module.css';

type SectionProps = {
  id: string;
  alt?: boolean;
  children: ReactNode;
};

export function Section({ id, alt = false, children }: SectionProps) {
  return (
    <section id={id} className={`${styles.section} ${alt ? styles.alt : ''}`}>
      {children}
    </section>
  );
}
