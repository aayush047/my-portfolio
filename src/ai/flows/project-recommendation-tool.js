'use server';

/**
 * @fileOverview An AI-powered project recommendation tool for Aayush's portfolio.
 *
 * - generateProjectRecommendation - A function that generates personalized project ideas.
 */

const {ai} = require('@/ai/genkit');
const {z} = require('genkit');

const ProjectRecommendationInputSchema = z.object({
  about: z.string().describe("Aayush's background and passions as a MERN stack developer."),
  skills: z.string().describe('A list of Aayush Patidar’s skills and technologies.'),
  projects: z.string().describe('Descriptions of Aayush’s past MERN stack projects.'),
});


const ProjectRecommendationOutputSchema = z.object({
  recommendation: z.string().describe('A personalized project idea for Aayush.'),
  reasoning: z
    .string()
    .describe('The AI’s reasoning for suggesting this project.'),
});


async function generateProjectRecommendation(
  input
) {
  return projectRecommendationFlow(input);
}
module.exports.generateProjectRecommendation = generateProjectRecommendation;


const prompt = ai.definePrompt({
  name: 'projectRecommendationPrompt',
  input: {schema: ProjectRecommendationInputSchema},
  output: {schema: ProjectRecommendationOutputSchema},
  prompt: `You are an AI assistant that reviews MERN stack developer Aayush Patidar’s portfolio and suggests a project he could build to enhance it.

  Consider his background, skills, and past projects to come up with a project idea that is both relevant and demonstrates growth.

  About Aayush: {{{about}}}
  Skills: {{{skills}}}
  Projects: {{{projects}}}

  What project should Aayush build to improve his portfolio? Explain your reasoning.

  Respond in the following format:
  {
    "recommendation": "",
    "reasoning": "",
  }`,
});

const projectRecommendationFlow = ai.defineFlow(
  {
    name: 'projectRecommendationFlow',
    inputSchema: ProjectRecommendationInputSchema,
    outputSchema: ProjectRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output;
  }
);
