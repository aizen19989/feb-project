'use server';

/**
 * @fileOverview Implements the Expert Q&A flow, allowing farmers to submit questions and receive AI-generated summaries
 *               of existing expert advice, or have their question routed to an expert if no advice exists.
 *
 * - expertQAFlow - The main flow for handling farmer questions.
 * - ExpertQAInput - The input type for the expertQAFlow function.
 * - ExpertQAOutput - The return type for the expertQAFlow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExpertQAInputSchema = z.object({
  question: z.string().describe('The farmer’s question about a farming challenge.'),
});
export type ExpertQAInput = z.infer<typeof ExpertQAInputSchema>;

const ExpertQAOutputSchema = z.object({
  answer: z.string().describe('The AI-generated summary of existing expert advice, or a message indicating the question has been routed to an expert.'),
});
export type ExpertQAOutput = z.infer<typeof ExpertQAOutputSchema>;

const checkExistingAnswerTool = ai.defineTool({
  name: 'checkExistingAnswer',
  description: 'Checks if a similar question has already been answered by an expert.',
  inputSchema: z.object({
    question: z.string().describe('The farmer’s question.'),
  }),
  outputSchema: z.string().nullable().describe('The existing answer if found, otherwise null.'),
},
async (input) => {
  // TODO: Implement the logic to check for existing answers in a database or knowledge base.
  // For now, always return null to simulate no existing answer.
  console.log(`Checking for existing answer for question: ${input.question}`);
  return null; // Replace with actual implementation
});

const expertQAPrompt = ai.definePrompt({
  name: 'expertQAPrompt',
  input: {schema: ExpertQAInputSchema},
  output: {schema: ExpertQAOutputSchema},
  tools: [checkExistingAnswerTool],
  prompt: `You are an AI assistant helping farmers by answering their questions.

  The farmer has asked the following question:
  {{question}}

  First, use the checkExistingAnswer tool to see if a similar question has already been answered. 
  If an answer is found, return it directly to the user.
  If no answer is found, respond that the question has been routed to an expert.
  `,
});

export async function expertQA(input: ExpertQAInput): Promise<ExpertQAOutput> {
  return expertQAFlow(input);
}

const expertQAFlow = ai.defineFlow({
    name: 'expertQAFlow',
    inputSchema: ExpertQAInputSchema,
    outputSchema: ExpertQAOutputSchema,
  },
  async input => {
    const {output} = await expertQAPrompt(input);
    return output!;
  }
);
