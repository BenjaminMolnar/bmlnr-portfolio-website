import { useEffect } from 'react';

export const SITE_URL = 'https://bmlnr.com';

type DocumentMeta = { title: string; description?: string; canonical?: string };

export function useDocumentMeta({ title, description, canonical }: DocumentMeta) {
  useEffect(() => {
    document.title = title;
    if (description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', description);
    }
    if (canonical) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    }
  }, [title, description, canonical]);
}
