import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Jiliane Aguanza",
};

const projects = [
  {
    id: 1,
    name: "Personal Portfolio",
    description:
      "A simple website introducing me and showcasing the projects I build.",
  },
  {
    id: 2,
    name: "Study Planner",
    description:
      "A task planner concept for organizing assignments and study sessions.",
  },
  {
    id: 3,
    name: "IT Learning Journal",
    description:
      "A collection of notes and reflections from my Information Technology studies.",
  },
];

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-4xl font-bold">Projects</h1>
      <p className="mt-4 text-gray-700">
        A few projects and ideas from my learning journey.
      </p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.id}
            className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="mt-2 text-gray-700">{project.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
