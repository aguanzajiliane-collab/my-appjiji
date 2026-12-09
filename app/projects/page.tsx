import type { Metadata } from "next";
import { projects } from "../../lib/projects";
import SearchProjects from "./search-projects";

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

      <SearchProjects projects={projects} />
    </section>
  );
}
