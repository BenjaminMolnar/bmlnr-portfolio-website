import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import styles from './Field.module.css';

type FieldProps = {
  label: string;
  as?: 'input' | 'textarea';
} & (InputHTMLAttributes<HTMLInputElement> | TextareaHTMLAttributes<HTMLTextAreaElement>);

export function Field({ label, as = 'input', ...rest }: FieldProps) {
  return (
    <label className={styles.field}>
      <span className="t-label-m">{label}</span>
      {as === 'textarea' ? (
        <textarea
          className={`${styles.control} t-body-m`}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          className={`${styles.control} t-body-m`}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
    </label>
  );
}
