import { MockInterview } from "@/components/mock-interview";

export default function MockInterviewPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">AI Mock Interview</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Practice your interview skills with an AI coach and get instant feedback on your performance and eye contact.
        </p>
      </header>
      <main>
        <MockInterview />
      </main>
    </div>
  );
}
