import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MockInterview } from "@/components/mock-interview";
import { JobMatcher } from "@/components/job-matcher";

export default function JobsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">Career Advancement</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Find your next role and prepare for success with our AI-powered job tools.
        </p>
      </header>
      <Tabs defaultValue="matching" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="matching">AI Job Matching</TabsTrigger>
          <TabsTrigger value="interview">AI Mock Interview</TabsTrigger>
        </TabsList>
        <TabsContent value="matching" className="mt-6">
          <JobMatcher />
        </TabsContent>
        <TabsContent value="interview" className="mt-6">
           <MockInterview />
        </TabsContent>
      </Tabs>
    </div>
  );
}
