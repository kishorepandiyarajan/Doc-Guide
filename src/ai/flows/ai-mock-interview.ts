
'use server';

/**
 * @fileOverview This file defines a Genkit flow for conducting AI-powered mock interviews and providing personalized feedback.
 *
 * - aiMockInterview - A function that conducts a mock interview and provides feedback.
 * - AIMockInterviewInput - The input type for the aiMockInterview function.
 * - AIMockInterviewOutput - The return type for the aiMockInterview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIMockInterviewInputSchema = z.object({
  jobDescription: z.string().describe('The description of the job being interviewed for.'),
  resume: z.string().describe('The resume of the candidate.'),
  userResponse: z.string().describe("The user's response to the interview question."),
  interviewQuestion: z.string().describe('The interview question asked by the AI.'),
});
export type AIMockInterviewInput = z.infer<typeof AIMockInterviewInputSchema>;

const AIMockInterviewOutputSchema = z.object({
  feedback: z.string().describe("Personalized feedback on the user's response."),
  followUpQuestion: z.string().describe('A follow-up question for the user.'),
  eyeContactFeedback: z.string().describe('Feedback on the user\'s eye contact and body language.'),
  vocalConfidenceFeedback: z.string().describe('Feedback on the user\'s vocal confidence and tone.'),
});
export type AIMockInterviewOutput = z.infer<typeof AIMockInterviewOutputSchema>;

export async function aiMockInterview(input: AIMockInterviewInput): Promise<AIMockInterviewOutput> {
  return aiMockInterviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMockInterviewPrompt',
  input: {schema: AIMockInterviewInputSchema},
  output: {schema: AIMockInterviewOutputSchema},
  prompt: `You are an AI interview coach. A candidate is interviewing for a job with the following description:

{{jobDescription}}

The candidate has the following resume:

{{resume}}

You just asked the candidate the following question:

{{interviewQuestion}}

The candidate responded with the following:

{{userResponse}}

Provide feedback to the candidate on their response. Also provide a follow up question to ask the candidate. Finally, provide feedback on the user's eye contact and body language based on their video and their vocal confidence from the text of their response.

Make sure that the follow up question relates to either their job description or their resume.
`,
});

const aiMockInterviewFlow = ai.defineFlow(
  {
    name: 'aiMockInterviewFlow',
    inputSchema: AIMockInterviewInputSchema,
    outputSchema: AIMockInterviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
