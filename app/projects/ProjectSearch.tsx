"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
        aria-label="Search projects"
        className="mt-4 mb-4 p-2 border rounded w-full"
      />

      {filtered.length === 0 ? (
        <p className="mt-2 text-red-500">No projects found.</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {filtered.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="underline">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
