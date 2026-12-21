import { useEffect } from 'react';

type DocumentMeta = { title: string; description?: string };

export function useDocumentMeta({ title, description }: DocumentMeta) {
  useEffect(() => {
    document.title = title;
    if (description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', description);
    }
  }, [title, description]);
}
