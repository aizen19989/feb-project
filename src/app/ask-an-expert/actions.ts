'use server';

import { expertQA, type ExpertQAInput, type ExpertQAOutput } from '@/ai/flows/expert-q-and-a';

export async function askQuestion(input: ExpertQAInput): Promise<ExpertQAOutput> {
  // In a real application, you might add user authentication checks,
  // validation, or logging before calling the AI flow.
  try {
    const result = await expertQA(input);
    return result;
  } catch (error) {
    console.error("Error calling expertQA flow:", error);
    // Return a user-friendly error message.
    return { answer: "An unexpected error occurred while processing your question. Please try again later." };
  }
}
