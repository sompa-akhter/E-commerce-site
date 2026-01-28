'use server';
/**
 * @fileOverview Generates a personalized consultation summary based on user's business requirements.
 *
 * - generatePersonalizedConsultationSummary - A function that generates the consultation summary.
 * - ConsultationInput - The input type for the generatePersonalizedConsultationSummary function.
 * - ConsultationOutput - The return type for the generatePersonalizedConsultationSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConsultationInputSchema = z.object({
  businessRequirements: z
    .string()
    .describe('Detailed description of the business requirements.'),
});
export type ConsultationInput = z.infer<typeof ConsultationInputSchema>;

const ConsultationOutputSchema = z.object({
  consultationSummary: z
    .string()
    .describe('A personalized consultation summary based on the business requirements.'),
});
export type ConsultationOutput = z.infer<typeof ConsultationOutputSchema>;

export async function generatePersonalizedConsultationSummary(
  input: ConsultationInput
): Promise<ConsultationOutput> {
  return personalizedConsultationSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedConsultationSummaryPrompt',
  input: {schema: ConsultationInputSchema},
  output: {schema: ConsultationOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized consultation summaries for enterprise businesses looking for cloud solutions. Based on the business requirements provided, generate a detailed and helpful consultation summary.

Business Requirements: {{{businessRequirements}}}`,
});

const personalizedConsultationSummaryFlow = ai.defineFlow(
  {
    name: 'personalizedConsultationSummaryFlow',
    inputSchema: ConsultationInputSchema,
    outputSchema: ConsultationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
