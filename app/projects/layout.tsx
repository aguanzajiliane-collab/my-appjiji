export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header className="mb-6 border-b pb-4">
        <h2 className="text-xl font-bold">
          My Project Collection
        </h2>

        <p className="mt-1 text-sm text-gray-600">
          Exploring my work and learning journey.
        </p>
      </header>

      {children}
    </div>
  );
}
