import { JobMatcher } from "@/components/job-matcher";

export default function JobsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">AI Job Matching</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Find your next role with our AI-powered job matching tool.
        </p>
      </header>
      <main>
        <JobMatcher />
      </main>
    </div>
  );
}
