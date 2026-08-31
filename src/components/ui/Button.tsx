import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary';

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({ variant = 'primary', children, ...rest }: ButtonProps) {
  const className = `${styles.button} ${styles[variant]} t-label-m`;

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={className} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={className} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
