import { useState } from 'react';
import styles from './ProjectImage.module.css';

type ProjectImageProps = {
  src: string;
  className?: string;
};

// Decorative project image. If the file is missing, renders an empty
// placeholder block instead of the browser's broken-image icon.
export function ProjectImage({ src, className = '' }: ProjectImageProps) {
  // Remember which src failed, so a new src gets a fresh attempt.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return <div className={`${styles.placeholder} ${className}`} aria-hidden="true" />;
  }

  return <img src={src} alt="" className={className} onError={() => setFailedSrc(src)} />;
}
