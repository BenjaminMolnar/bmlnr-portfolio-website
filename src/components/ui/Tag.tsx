import type { ReactNode } from 'react';
import styles from './Tag.module.css';

type TagProps = {
  children: ReactNode;
};

export function Tag({ children }: TagProps) {
  return <span className={`${styles.tag} t-label-s`}>{children}</span>;
}
