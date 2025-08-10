import { JobMatcher } from "@/components/job-matcher";
import { MockInterview } from "@/components/mock-interview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, Video } from "lucide-react";

export default function JobsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">Career Advancement</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Utilize our AI-powered tools to find your next role and practice for your interviews.
        </p>
      </header>
      <main>
        <Tabs defaultValue="job-matcher" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
            <TabsTrigger value="job-matcher">
              <Briefcase className="mr-2 size-4" />
              AI Job Matching
            </TabsTrigger>
            <TabsTrigger value="mock-interview">
              <Video className="mr-2 size-4" />
              AI Mock Interview
            </TabsTrigger>
          </TabsList>
          <TabsContent value="job-matcher" className="mt-6">
            <JobMatcher />
          </TabsContent>
          <TabsContent value="mock-interview" className="mt-6">
            <MockInterview />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
