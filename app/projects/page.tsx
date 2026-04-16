const projects = [
  {
    title: "Project One",
    description: "A brief description of what this project does and the problem it solves.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/kkuzhelnykova",
    live: "",
  },
  {
    title: "Project Two",
    description: "A brief description of what this project does and the problem it solves.",
    tech: ["Python", "Flask", "PostgreSQL"],
    github: "https://github.com/kkuzhelnykova",
    live: "",
  },
  {
    title: "Project Three",
    description: "A brief description of what this project does and the problem it solves.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/kkuzhelnykova",
    live: "",
  },
]

export default function ProjectsPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6">
      <div className="max-w-2xl w-full flex flex-col gap-8">
        <h1 className="text-3xl font-bold">Projects</h1>
        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <div key={project.title} className="rounded-lg border p-5 flex flex-col gap-3">
              <h2 className="text-lg font-semibold">{project.title}</h2>
              <p className="text-sm text-muted-foreground">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-md bg-muted px-2 py-0.5 text-xs">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 text-sm">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="text-primary hover:underline">
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer"
                    className="text-primary hover:underline">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
