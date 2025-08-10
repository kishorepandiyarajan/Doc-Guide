import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Briefcase, Building } from "lucide-react";
import { MockInterview } from "@/components/mock-interview";

const dummyJobs = [
  {
    title: "Frontend Developer",
    company: "Innovate Inc.",
    location: "Remote",
    description: "Seeking a passionate Frontend Developer to build beautiful and responsive user interfaces.",
  },
  {
    title: "UX/UI Designer",
    company: "Creative Solutions",
    location: "New York, NY",
    description: "Join our team to design intuitive and engaging experiences for our users.",
  },
  {
    title: "Product Manager",
    company: "Future Tech",
    location: "San Francisco, CA",
    description: "Lead the development of our next-generation products from concept to launch.",
  },
  {
    title: "Data Analyst",
    company: "Insights Co.",
    location: "Chicago, IL",
    description: "Analyze large datasets to provide actionable insights for business growth.",
  },
];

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
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Find Your Next Opportunity</CardTitle>
              <CardDescription>
                Use our AI-powered search to find jobs that match your skills and preferences.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                  <Input placeholder="Job title, keywords, or company" className="pl-10" />
                </div>
                <div className="relative flex-grow">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                  <Input placeholder="City, state, or remote" className="pl-10" />
                </div>
                <Button className="w-full md:w-auto">
                  <Search className="mr-2 size-4" />
                  Find Jobs
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {dummyJobs.map((job, index) => (
                  <Card key={index} className="hover:bg-accent/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="font-headline">{job.title}</CardTitle>
                      <CardDescription className="flex items-center gap-4 pt-2">
                        <span className="flex items-center gap-1.5"><Building className="size-4" /> {job.company}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="size-4" /> {job.location}</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{job.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="interview" className="mt-6">
           <MockInterview />
        </TabsContent>
      </Tabs>
    </div>
  );
}
