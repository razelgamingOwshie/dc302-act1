export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  { slug: "portfolio", name: "Portfolio", description: "My personal site built with Next.js" },
  { slug: "todo-app", name: "Todo App", description: "A simple task list" },
  { slug: "weather-app", name: "Weather App", description: "Shows the weather of the city" },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
