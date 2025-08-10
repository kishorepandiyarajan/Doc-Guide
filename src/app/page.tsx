import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, GraduationCap, Briefcase, ArrowRight, MessageSquare, Video } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Welcome to Unlock Pathways</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl">
          Your all-in-one platform to seamlessly acquire documents, find scholarships, and land your dream job. Let's unlock your future, together.
        </p>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard
          href="/documents"
          icon={<FileText className="size-8 text-primary" />}
          title="Document Acquisition"
          description="Navigate the complexities of obtaining personal certificates with our step-by-step guides."
        />
        <FeatureCard
          href="/scholarships"
          icon={<GraduationCap className="size-8 text-primary" />}
          title="AI Scholarship Matcher"
          description="Discover scholarship opportunities tailored to your unique profile with our AI-powered tool."
        />
        <FeatureCard
          href="/jobs"
          icon={<Briefcase className="size-8 text-primary" />}
          title="AI Job Matching"
          description="Let our AI analyze your resume and suggest the perfect job roles and companies for you."
        />
        <FeatureCard
          href="/mock-interview"
          icon={<Video className="size-8 text-primary" />}
          title="AI Mock Interview"
          description="Practice your interview skills with an AI coach and get instant feedback on your performance."
        />
        <FeatureCard
          href="/chatbot"
          icon={<MessageSquare className="size-8 text-primary" />}
          title="Lynx"
          description="Have questions? Our AI-powered chatbot is here to help you with any questions you may have."
        />
      </main>
    </div>
  );
}

interface FeatureCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ href, icon, title, description }: FeatureCardProps) {
  return (
    <Card className="flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="mb-4">{icon}</div>
        <div>
          <CardTitle className="font-headline text-2xl">{title}</CardTitle>
          <CardDescription className="text-base pt-2">
            {description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Button asChild variant="outline" className="w-full">
          <Link href={href}>
            <React.Fragment>
              Get Started <ArrowRight className="ml-2 size-4" />
            </React.Fragment>
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
