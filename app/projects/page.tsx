import { projects } from "@/lib/projects";
import ProjectSearch from "./ProjectSearch";

export const metadata = {
  title: "Projects | Razelle Bustalinio",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}
