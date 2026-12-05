export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    description: "My personal website built with Next.js.",
  },
  {
    slug: "study-planner",
    name: "Study Planner",
    description: "A simple task planner for organizing assignments.",
  },
  {
    slug: "it-learning-journal",
    name: "IT Learning Journal",
    description: "A collection of my learning experiences in IT.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
