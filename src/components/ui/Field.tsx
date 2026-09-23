import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import styles from './Field.module.css';

type FieldProps = {
  label: string;
  as?: 'input' | 'textarea';
  required?: boolean;
} & (InputHTMLAttributes<HTMLInputElement> | TextareaHTMLAttributes<HTMLTextAreaElement>);

export function Field({ label, as = 'input', required, ...rest }: FieldProps) {
  return (
    <label className={styles.field}>
      <span className="t-label-m">
        {label}
        {required && <span className={styles.asterisk}> *</span>}
      </span>
      {as === 'textarea' ? (
        <textarea
          className={`${styles.control} t-body-m`}
          required={required}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          className={`${styles.control} t-body-m`}
          required={required}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
    </label>
  );
}
