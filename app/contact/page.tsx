export default function ContactPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6">
      <div className="max-w-2xl w-full flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold">Contact</h1>
          <p className="text-muted-foreground">
            I&apos;m open to internships, collaborations, and new opportunities. Feel free to reach out!
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <a
            href="mailto:your@email.com"
            className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-muted"
          >
            <span className="text-sm font-medium">Email</span>
            <span className="text-sm text-muted-foreground">your@email.com</span>
          </a>
          <a
            href="https://www.linkedin.com/in/kkuzhelnykova"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-muted"
          >
            <span className="text-sm font-medium">LinkedIn</span>
            <span className="text-sm text-muted-foreground">linkedin.com/in/kkuzhelnykova</span>
          </a>
          <a
            href="https://github.com/kkuzhelnykova"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-muted"
          >
            <span className="text-sm font-medium">GitHub</span>
            <span className="text-sm text-muted-foreground">github.com/kkuzhelnykova</span>
          </a>
        </div>
      </div>
    </div>
  )
}
