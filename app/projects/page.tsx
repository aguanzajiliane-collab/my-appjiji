import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "../../lib/projects";

export const metadata: Metadata = {
  title: "Projects | Jiliane Aguanza",
};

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
            key={project.slug}
            className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold">
              {project.name}
            </h2>

            <p className="mt-2 text-gray-700">
              {project.description}
            </p>

            <Link
              href={`/projects/${project.slug}`}
              className="mt-4 inline-block font-medium text-blue-600 hover:underline"
            >
              View Project →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
