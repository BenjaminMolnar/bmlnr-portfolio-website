export type ProjectStatus = 'in-progress' | 'in-design' | 'pre-launch' | 'completed';

export type Project = {
  slug: string;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  tech: string[];
  links: {
    live?: string;
    github?: string;
    upstream?: string;
    pullRequest?: string;
    issue?: string;
  };
  cover: string;
  gallery: { src: string; captionKey: string }[];
};

export const projects: Project[] = [
  {
    slug: 'gemer-grand-slam',
    year: '2026',
    status: 'in-progress',
    featured: true,
    tech: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    links: {
      live: 'https://www.gemergrandslam.sk',
      github: 'https://github.com/BenjaminMolnar/gemer-grand-slam',
    },
    cover: '/images/projects/gemer-grand-slam/cover.png',
    gallery: [{ src: '/images/projects/gemer-grand-slam/cover.png', captionKey: 'cover' }],
  },
  {
    slug: 'kestra-contribution',
    year: '2026',
    status: 'completed',
    featured: true,
    tech: ['Java', 'TypeScript', 'Vue', 'JUnit 5', 'JMH'],
    links: {
      github: 'https://github.com/BenjaminMolnar/kestra',
      upstream: 'https://github.com/kestra-io/kestra',
      pullRequest: 'https://github.com/kestra-io/kestra/pull/20844',
      issue: 'https://github.com/kestra-io/kestra/issues/20117',
    },
    cover: '/images/projects/kestra-open-source/cover.png',
    gallery: [
      { src: '/images/projects/kestra-open-source/gantt_playground_before.png', captionKey: 'ganttBefore' },
      { src: '/images/projects/kestra-open-source/gantt_playground_after_fix.png', captionKey: 'ganttAfter' },
      { src: '/images/projects/kestra-open-source/coverage_pred.png', captionKey: 'coverageBefore' },
      { src: '/images/projects/kestra-open-source/coverage_po.png', captionKey: 'coverageAfter' },
      { src: '/images/projects/kestra-open-source/profilacia_pred.png', captionKey: 'profileBefore' },
      { src: '/images/projects/kestra-open-source/profilacia_po.png', captionKey: 'profileAfter' },
    ],
  },
  {
    slug: 'j-elkor',
    year: '2026',
    status: 'pre-launch',
    featured: true,
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    links: {
      live: 'https://www.j-elkor.sk',
      github: 'https://github.com/BenjaminMolnar/j-elkor-web',
    },
    cover: '/images/projects/j-elkor/cover.png',
    gallery: [{ src: '/images/projects/j-elkor/cover.png', captionKey: 'cover' }],
  },
  {
    slug: 'parkinsons-voice-biomarkers',
    year: '2025',
    status: 'completed',
    featured: true,
    tech: ['Python', 'scikit-learn', 'librosa', 'SHAP', 'XGBoost'],
    links: { github: 'https://github.com/BenjaminMolnar/parkinsons-detection-ml' },
    cover: '/images/projects/parkinsons-voice-biomarkers/cover.png',
    gallery: [{ src: '/images/projects/parkinsons-voice-biomarkers/cover.png', captionKey: 'cover' }],
  },
  {
    slug: 'parkinsons-detection-api',
    year: '2026',
    status: 'in-progress',
    featured: true,
    tech: ['Python', 'Machine Learning'],
    links: {},
    cover: '/images/projects/parkinsons-detection-api/cover.png',
    gallery: [{ src: '/images/projects/parkinsons-detection-api/cover.png', captionKey: 'cover' }],
  },
];
