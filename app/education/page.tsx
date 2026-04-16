const education = [
  {
    school: "University of Arizona",
    degree: "Bachelor of Science in Software Engineering",
    period: "2022 – Present",
    details: [
      "Relevant coursework: Data Structures, Algorithms, Software Design, Web Development",
      "GPA: X.X / 4.0",
      "Member of [clubs / organizations]",
    ],
  },
]

export default function EducationPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6">
      <div className="max-w-2xl w-full flex flex-col gap-8">
        <h1 className="text-3xl font-bold">Education</h1>
        <div className="flex flex-col gap-6">
          {education.map((entry) => (
            <div key={entry.school} className="rounded-lg border p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{entry.school}</h2>
                  <p className="text-sm text-muted-foreground">{entry.degree}</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">{entry.period}</span>
              </div>
              <ul className="list-disc list-inside text-sm text-muted-foreground flex flex-col gap-1">
                {entry.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
