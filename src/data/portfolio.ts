export const profile = {
  name: 'Soulaiman Hamdan',
  location: 'Rabat, Morocco',
  headline: 'Software engineer in training, focused on data engineering.',
  github: 'https://github.com/Dexter88xD',
  linkedin: 'https://www.linkedin.com/in/soulaiman-hamdan-471643175/',
  email: 'soulaymanehamdan2@gmail.com',
  cvUrl: '/cv.pdf',
};

export const projects = [
  {
    title: 'AFCON 2025 ETL Pipeline',
    category: 'Data engineering',
    description: 'A personal ETL project that processes 52 football matches from CSV, parses match dates, removes duplicates and loads structured data into PostgreSQL using conflict-aware upserts.',
    stack: ['Python', 'pandas', 'SQL', 'PostgreSQL', 'psycopg2'],
  },
  {
    title: 'Inception',
    category: 'Infrastructure',
    description: 'A containerised infrastructure project, focused on service isolation, networking and reproducible deployment.',
    stack: ['Docker', 'Docker Compose', 'Linux'],
  },
  {
    title: 'MiniRT',
    category: 'Systems programming',
    description: 'A ray tracer written in C, with camera transformations, geometric intersections and lighting.',
    stack: ['C', 'Linear algebra', 'Ray tracing'],
  },
  {
    title: 'Minishell',
    category: 'Systems programming',
    description: 'A Unix shell implementation with command parsing, built-in commands, pipes, redirections and signals.',
    stack: ['C', 'Unix', 'Processes'],
  },
];

export const skillGroups = [
  { title: 'Data & databases', skills: ['Python', 'SQL', 'PostgreSQL', 'MySQL', 'Apache Kafka'] },
  { title: 'Software engineering', skills: ['C', 'C++', 'TypeScript', 'React', 'NestJS', 'REST APIs'] },
  { title: 'Infrastructure & collaboration', skills: ['Docker', 'Linux', 'Git', 'GitHub Actions', 'Jira', 'Scrum'] },
];
