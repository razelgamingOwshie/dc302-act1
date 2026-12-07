import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export const dynamic = "force-static";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 2-second demo delay so the loading screen can be seen
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project failed to load. Please try again later.");
  }

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="mt-2">{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="mt-4 inline-block underline">
        Back to projects
      </Link>
    </main>
  );
}
