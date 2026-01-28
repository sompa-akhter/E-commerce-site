'use server';

/**
 * @fileOverview An AI-powered business requirements analyzer flow.
 *
 * - analyzeRequirements - A function that takes business requirements as input and returns cloud solution recommendations.
 * - AnalyzeRequirementsInput - The input type for the analyzeRequirements function.
 * - AnalyzeRequirementsOutput - The return type for the analyzeRequirements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeRequirementsInputSchema = z.object({
  businessRequirements: z
    .string()
    .describe('A detailed description of the business requirements.'),
});
export type AnalyzeRequirementsInput = z.infer<typeof AnalyzeRequirementsInputSchema>;

const AnalyzeRequirementsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('AI-powered recommendations for suitable cloud solutions.'),
  summary: z.string().describe('A summary of the consultation.'),
});
export type AnalyzeRequirementsOutput = z.infer<typeof AnalyzeRequirementsOutputSchema>;

export async function analyzeRequirements(
  input: AnalyzeRequirementsInput
): Promise<AnalyzeRequirementsOutput> {
  return analyzeRequirementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeRequirementsPrompt',
  input: {schema: AnalyzeRequirementsInputSchema},
  output: {schema: AnalyzeRequirementsOutputSchema},
  prompt: `You are an AI cloud consultant specializing in providing cloud solution recommendations based on business requirements.

  Analyze the business requirements below and provide suitable cloud solution recommendations. Include a summary of the consultation.

  Business Requirements: {{{businessRequirements}}}

  Format your response as a JSON object:
  {
    "recommendations": "",
    "summary": ""
  }`,
});

const analyzeRequirementsFlow = ai.defineFlow(
  {
    name: 'analyzeRequirementsFlow',
    inputSchema: AnalyzeRequirementsInputSchema,
    outputSchema: AnalyzeRequirementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
