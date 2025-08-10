'use server';

/**
 * @fileOverview This file defines a Genkit flow for matching users with job opportunities based on their resume.
 *
 * - matchJobs - A function that analyzes a resume and suggests jobs.
 * - JobMatchInput - The input type for the matchJobs function.
 * - JobMatchOutput - The return type for the matchJobs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobMatchInputSchema = z.object({
  resume: z.string().describe('The user\'s resume to be analyzed.'),
});
export type JobMatchInput = z.infer<typeof JobMatchInputSchema>;

const JobMatchOutputSchema = z.object({
  analysis: z.string().describe('A summary of the resume\'s strengths and weaknesses.'),
  suitableRoles: z.array(z.string()).describe('A list of job roles that are a good fit for the user.'),
  suggestedCompanies: z.array(
    z.object({
      name: z.string().describe('Name of the company.'),
      reasoning: z.string().describe('Reasoning for why this company is a good fit.'),
    })
  ).describe('A list of suggested companies with openings for the suitable roles.'),
});
export type JobMatchOutput = z.infer<typeof JobMatchOutputSchema>;

export async function matchJobs(input: JobMatchInput): Promise<JobMatchOutput> {
  return jobMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobMatchPrompt',
  input: {schema: JobMatchInputSchema},
  output: {schema: JobMatchOutputSchema},
  prompt: `You are an expert career coach and recruiter. Analyze the following resume and provide a detailed analysis.

Resume:
{{{resume}}}

Based on the resume, provide the following:
1.  A brief analysis of the candidate's strengths and areas for improvement.
2.  A list of 3-5 suitable job roles for this candidate.
3.  A list of 3-5 well-known companies that are likely hiring for these roles and would be a good fit for the candidate, along with a brief reason for each suggestion.`,
});

const jobMatchFlow = ai.defineFlow(
  {
    name: 'jobMatchFlow',
    inputSchema: JobMatchInputSchema,
    outputSchema: JobMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
