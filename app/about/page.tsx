export default function AboutPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6">
      <div className="max-w-2xl w-full flex flex-col gap-6">
        <h1 className="text-3xl font-bold">About Me</h1>
        <p className="text-muted-foreground leading-relaxed">
          Hi, I'm Karyna — a Software Engineering student at the University of Arizona with a
          passion for building clean, user-friendly applications. I enjoy working across the full
          stack and am always looking to learn new technologies.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          When I'm not coding, you can find me [your interests here — e.g. hiking, reading, etc.].
          I'm currently seeking internship and co-op opportunities where I can contribute and grow.
        </p>
      </div>
    </div>
  )
}
