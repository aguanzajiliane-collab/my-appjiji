"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "../../lib/projects";

export default function SearchProjects({ projects }: { projects: Project[] }) {
  const [searchText, setSearchText] = useState("");

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(searchText.toLowerCase()),
  );

  return (
    <div>
      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search projects..."
        className="mt-6 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 sm:max-w-md"
      />

      {filteredProjects.length === 0 ? (
        <p className="mt-6 text-gray-700">No projects found.</p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {filteredProjects.map((project) => (
            <li
              key={project.slug}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold">{project.name}</h2>
              <p className="mt-2 text-gray-700">{project.description}</p>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-4 inline-block font-medium text-blue-600 hover:underline"
              >
                View Project →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
