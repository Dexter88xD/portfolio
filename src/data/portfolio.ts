export const profile = {
  name: "Soulaiman Hamdan",
  location: "Tangier, Morocco",
  headline: "Software engineer in training, focused on data engineering.",
  github: "https://github.com/Dexter88xD",
  linkedin: "https://www.linkedin.com/in/soulaiman-hamdan-471643175/",
  email: "soulaymanehamdan2@gmail.com",
  cvUrl: "/cv.pdf",
};

type Project = {
  title: string;
  category: string;
  description: string;
  stack: string[];
  repository?: string;
};

export const projects: Project[] = [
  {
    title: "AFCON 2025 ETL Pipeline",
    repository: "https://github.com/Dexter88xD/afcon-etl",
    category: "Data engineering",
    description:
      "A personal ETL project that processes 52 football matches from CSV, parses match dates, removes duplicates and loads structured data into PostgreSQL using conflict-aware upserts.",
    stack: ["Python", "pandas", "SQL", "PostgreSQL", "psycopg2"],
  },
  {
    title: "Inception",
    repository: "https://github.com/Dexter88xD/inception",
    category: "Infrastructure",
    description:
      "A containerised infrastructure project, focused on service isolation, networking and reproducible deployment.",
    stack: ["Docker", "Docker Compose", "Linux"],
  },
  {
    title: "MiniRT",
    repository: "https://github.com/Dexter88xD/minirt",
    category: "Systems programming",
    description:
      "A ray tracer written in C, with camera transformations, geometric intersections and lighting.",
    stack: ["C", "Linear algebra", "Ray tracing"],
  },
  {
    title: "Minishell",
    repository: "https://github.com/Dexter88xD/minishell",
    category: "Systems programming",
    description:
      "A Unix shell implementation with command parsing, built-in commands, pipes, redirections and signals.",
    stack: ["C", "Unix", "Processes"],
  },
];

export const skillGroups = [
  {
    title: "Data & databases",
    skills: ["Python", "SQL", "PostgreSQL", "MySQL", "Apache Kafka"],
  },
  {
    title: "Software engineering",
    skills: ["C", "C++", "TypeScript", "React", "NestJS", "REST APIs"],
  },
  {
    title: "Infrastructure & collaboration",
    skills: ["Docker", "Linux", "Git", "GitHub Actions", "Jira", "Scrum"],
  },
];
