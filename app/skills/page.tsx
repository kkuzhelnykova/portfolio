const skillGroups = [
  {
    category: "Languages",
    skills: ["Python", "Java", "TypeScript", "JavaScript", "C++"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Backend & Tools",
    skills: ["Node.js", "Git", "GitHub", "SQL", "REST APIs"],
  },
]

export default function SkillsPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6">
      <div className="max-w-2xl w-full flex flex-col gap-8">
        <h1 className="text-3xl font-bold">Skills</h1>
        {skillGroups.map(({ category, skills }) => (
          <div key={category} className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              {category}
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border px-3 py-1 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
