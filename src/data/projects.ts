export type ProjectStatus = 'in-progress' | 'in-design' | 'pre-launch' | 'completed';

export type Project = {
  slug: string;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  tech: string[];
  links: { live?: string; github?: string };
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
