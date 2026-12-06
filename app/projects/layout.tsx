export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Projects</h2>
      {children}
    </div>
  );
}
