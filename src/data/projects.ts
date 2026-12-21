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
  // Krátke video bez zvuku na začiatku detailu; poster je náhľad, kým sa video načíta.
  video?: { src: string; poster?: string };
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
    gallery: [
      { src: '/images/projects/gemer-grand-slam/titulna_home_stranka.png', captionKey: 'homeHero' },
      { src: '/images/projects/gemer-grand-slam/cast_hlavnej_stranky_mini_rebricek.png', captionKey: 'homeRanking' },
      { src: '/images/projects/gemer-grand-slam/cast_hlavnej_stranky_mini_galeria_odkaz_na_onas.png', captionKey: 'homeGallery' },
      { src: '/images/projects/gemer-grand-slam/zoznam_turnajov.png', captionKey: 'tournaments' },
      { src: '/images/projects/gemer-grand-slam/ukazkovy_rebricek_iba_s_vymyslenymi_bodmi.png', captionKey: 'ranking' },
      { src: '/images/projects/gemer-grand-slam/galeria_ukazka.png', captionKey: 'gallery' },
      { src: '/images/projects/gemer-grand-slam/o_nas_podstranka_s_info.png', captionKey: 'about' },
    ],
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
    status: 'completed',
    featured: true,
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    links: {
      live: 'https://www.j-elkor.sk',
      github: 'https://github.com/BenjaminMolnar/j-elkor-web',
    },
    cover: '/images/projects/j-elkor/cover.png',
    gallery: [
      { src: '/images/projects/j-elkor/titulna_stranka_home.png', captionKey: 'home' },
      { src: '/images/projects/j-elkor/home_stranka_ponuky.png', captionKey: 'services' },
      { src: '/images/projects/j-elkor/podstranka_ponuky_elektroinstalacia.png', captionKey: 'servicePage' },
      { src: '/images/projects/j-elkor/kontakt_formular_plus_telefonne_cisla.png', captionKey: 'contact' },
      { src: '/images/projects/j-elkor/cast_galerie_a_footer_a_otvoreny_zoznam_ponuky_v_menu.png', captionKey: 'galleryFooter' },
    ],
    video: {
      src: '/images/projects/j-elkor/ukazka-webu.mp4',
      poster: '/images/projects/j-elkor/ukazka-webu-poster.jpg',
    },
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
