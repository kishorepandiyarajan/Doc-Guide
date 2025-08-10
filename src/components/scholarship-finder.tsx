'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ScholarshipMatchInput, ScholarshipMatchOutput, matchScholarships } from '@/ai/flows/scholarship-matcher';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ExternalLink, PiggyBank } from 'lucide-react';
import Link from 'next/link';
import { z } from 'zod';

const formSchema = z.object({
  communityAffiliations: z.string().min(2, { message: 'Please list any community affiliations.' }),
  educationLevel: z.string().min(2, { message: 'Please enter your education level.' }),
  achievements: z.string().min(10, { message: 'Please describe your achievements.' }),
  disabilityStatus: z.string().min(2, { message: 'Please enter your disability status (e.g., "None", "Visual Impairment").' }),
  sportsAchievements: z.string().min(2, { message: 'List sports achievements or "None".' }),
  militaryConnections: z.string().min(2, { message: 'List military connections or "None".' }),
});

export function ScholarshipFinder() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ScholarshipMatchOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      communityAffiliations: '',
      educationLevel: '',
      achievements: '',
      disabilityStatus: 'None',
      sportsAchievements: 'None',
      militaryConnections: 'None',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResults(null);
    try {
      const output = await matchScholarships(values);
      setResults(output);
    } catch (error) {
      console.error('Error matching scholarships:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to find scholarships. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Your Profile</CardTitle>
          <CardDescription>The more details you provide, the better the matches will be.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="educationLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Education Level</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., High School Senior, Undergraduate Sophomore" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="communityAffiliations"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Community Affiliations</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Girl Scouts, Local Church, Robotics Club" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="achievements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Academic & Extracurricular Achievements</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your awards, honors, leadership roles, etc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <FormField
                  control={form.control}
                  name="disabilityStatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Disability Status</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., None" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="sportsAchievements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sports Achievements</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Varsity Basketball Captain" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="militaryConnections"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Military Connections</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Dependent of a Veteran" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Find Scholarships
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {isLoading && (
        <div className="text-center p-8">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">Our AI is searching for opportunities...</p>
        </div>
      )}

      {results && (
        <div className="space-y-6">
          <h2 className="font-headline text-3xl font-bold">Matched Opportunities</h2>
          {results.scholarshipOpportunities.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.scholarshipOpportunities.map((scholarship, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                      <CardTitle className="font-headline text-xl">{scholarship.name}</CardTitle>
                      <div className="flex items-center gap-2 text-primary font-bold bg-primary/10 px-3 py-1 rounded-full">
                        <PiggyBank className="size-4" />
                        <span>{scholarship.amount}</span>
                      </div>
                    </div>
                    <CardDescription>{scholarship.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="space-y-2 text-sm">
                      <p><strong>Deadline:</strong> {scholarship.deadline}</p>
                      <p><strong>Eligibility:</strong> {scholarship.eligibilityCriteria}</p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full">
                      <Link href={scholarship.applicationLink} target="_blank" rel="noopener noreferrer">
                        Apply Now <ExternalLink className="ml-2 size-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground p-8 bg-card rounded-lg">
              No specific scholarships found based on your profile. Try broadening your criteria.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
