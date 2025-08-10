'use server';

/**
 * @fileOverview This file defines a Genkit flow for matching users with scholarship opportunities.
 *
 * It exports:
 * - `matchScholarships`: An async function that takes a user profile as input and returns a list of matching scholarship opportunities.
 * - `ScholarshipMatchInput`: The TypeScript interface defining the input schema for the flow.
 * - `ScholarshipMatchOutput`: The TypeScript interface defining the output schema for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScholarshipMatchInputSchema = z.object({
  communityAffiliations: z.string().describe('List of community affiliations of the user.'),
  educationLevel: z.string().describe('The education level of the user.'),
  achievements: z.string().describe('List of achievements of the user.'),
  disabilityStatus: z.string().describe('The disability status of the user.'),
  sportsAchievements: z.string().describe('List of sports achievements of the user.'),
  militaryConnections: z.string().describe('The military connections of the user.'),
});

export type ScholarshipMatchInput = z.infer<typeof ScholarshipMatchInputSchema>;

const ScholarshipMatchOutputSchema = z.object({
  scholarshipOpportunities: z.array(
    z.object({
      name: z.string().describe('Name of the scholarship.'),
      description: z.string().describe('Description of the scholarship.'),
      amount: z.string().describe('Amount of the scholarship.'),
      deadline: z.string().describe('Application deadline.'),
      eligibilityCriteria: z.string().describe('Eligibility criteria for the scholarship.'),
      applicationLink: z.string().describe('Link to the application.'),
    })
  ).describe('A list of scholarship opportunities matched to the user profile.'),
});

export type ScholarshipMatchOutput = z.infer<typeof ScholarshipMatchOutputSchema>;

export async function matchScholarships(input: ScholarshipMatchInput): Promise<ScholarshipMatchOutput> {
  return scholarshipMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scholarshipMatchPrompt',
  input: {schema: ScholarshipMatchInputSchema},
  output: {schema: ScholarshipMatchOutputSchema},
  prompt: `You are an AI assistant designed to match users with relevant scholarship opportunities based on their profile.

  Analyze the user's profile and provide a list of scholarship opportunities that match their qualifications and interests.

  User Profile:
  - Community Affiliations: {{{communityAffiliations}}}
  - Education Level: {{{educationLevel}}}
  - Achievements: {{{achievements}}}
  - Disability Status: {{{disabilityStatus}}}
  - Sports Achievements: {{{sportsAchievements}}}
  - Military Connections: {{{militaryConnections}}}

  Provide a list of scholarship opportunities with the following information for each:
  - Name
  - Description
  - Amount
  - Deadline
  - Eligibility Criteria
  - Application Link`,
});

const scholarshipMatchFlow = ai.defineFlow(
  {
    name: 'scholarshipMatchFlow',
    inputSchema: ScholarshipMatchInputSchema,
    outputSchema: ScholarshipMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
