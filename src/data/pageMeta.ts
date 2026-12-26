// Meta údaje podstránok pre prerender pri builde (scripts/prerender.mjs).
// V prehliadači sa nepoužíva — tam titulok a canonical nastavuje useDocumentMeta.
// Texty sú slovenské, lebo predgenerované HTML je jedno pre všetkých návštevníkov.
import sk from '../i18n/sk.json';
import { projects } from './projects';
import { SITE_URL } from '../hooks/useDocumentMeta';

export { SITE_URL };

export type PageMeta = {
  /** Cesta stránky, napr. "/project/j-elkor". */
  path: string;
  title: string;
  description: string;
};

type ProjectTexts = { title: string; summary: string };

/** Všetky detaily projektov, pre ktoré prerender vygeneruje vlastný HTML súbor. */
export function getProjectPages(): PageMeta[] {
  return projects.map((project) => {
    const texts = (sk.projects as unknown as Record<string, ProjectTexts>)[project.slug];
    return {
      path: `/project/${project.slug}`,
      title: sk.meta.projectTitle.replace('{{title}}', texts.title),
      description: texts.summary,
    };
  });
}
