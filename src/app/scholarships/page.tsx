import { ScholarshipFinder } from "@/components/scholarship-finder";

export default function ScholarshipsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">AI Scholarship Matcher</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Fill out your profile below, and our AI will find scholarship opportunities tailored just for you.
        </p>
      </header>
      <main>
        <ScholarshipFinder />
      </main>
    </div>
  );
}
