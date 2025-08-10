'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Sparkles, Rocket, Building, Lightbulb, CheckCircle } from 'lucide-react';
import { JobMatchOutput, matchJobs } from '@/ai/flows/job-matcher';

const formSchema = z.object({
  resume: z.string().min(100, 'Please provide a more detailed resume for a thorough analysis.'),
});

export function JobMatcher() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<JobMatchOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { resume: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResults(null);
    try {
      const output = await matchJobs(values);
      setResults(output);
    } catch (error) {
      console.error('Error matching jobs:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An AI error occurred while analyzing your resume. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Discover Your Next Role</CardTitle>
          <CardDescription>
            Paste your resume below and our AI will analyze it to suggest suitable job roles and companies for you.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
              <FormField
                control={form.control}
                name="resume"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Resume</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your entire resume here..."
                        {...field}
                        rows={12}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Analyze Resume
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {isLoading && (
        <div className="text-center p-8 flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-muted-foreground">Our AI is analyzing your resume. This may take a moment...</p>
        </div>
      )}

      {results && (
        <div className="space-y-8">
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle className="font-headline">Resume Analysis</AlertTitle>
            <AlertDescription className="whitespace-pre-wrap">{results.analysis}</AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Rocket className="text-primary" />
                Suitable Roles
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {results.suitableRoles.map((role, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="size-5 text-green-500" />
                  <p className="font-medium">{role}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Building className="text-primary" />
                Suggested Companies
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {results.suggestedCompanies.map((company, index) => (
                <div key={index} className="p-4 border rounded-lg bg-background">
                  <h4 className="font-semibold">{company.name}</h4>
                  <p className="text-sm text-muted-foreground">{company.reasoning}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
