'use server';

/**
 * @fileOverview This file contains all Genkit flows for the application.
 *
 * - generateProjectRecommendation: An AI-powered project recommendation tool.
 * - sendContactEmail: A flow for handling contact form submissions.
 */

const { ai } = require('@/ai/genkit');
const { z } = require('genkit');

// 1. Project Recommendation Flow
//----------------------------------------------------------------

const ProjectRecommendationInputSchema = z.object({
  about: z.string().describe("Aayush's background and passions as a MERN stack developer."),
  skills: z.string().describe('A list of Aayush Patidar’s skills and technologies.'),
  projects: z.string().describe('Descriptions of Aayush’s past MERN stack projects.'),
});

const ProjectRecommendationOutputSchema = z.object({
  recommendation: z.string().describe('A personalized project idea for Aayush.'),
  reasoning: z.string().describe('The AI’s reasoning for suggesting this project.'),
});

const projectRecommendationPrompt = ai.definePrompt({
  name: 'projectRecommendationPrompt',
  input: { schema: ProjectRecommendationInputSchema },
  output: { schema: ProjectRecommendationOutputSchema },
  prompt: `You are an AI assistant that reviews MERN stack developer Aayush Patidar’s portfolio and suggests a project he could build to enhance it.

  Consider his background, skills, and past projects to come up with a project idea that is both relevant and demonstrates growth.

  About Aayush: {{{about}}}
  Skills: {{{skills}}}
  Projects: {{{projects}}}

  What project should Aayush build to improve his portfolio? Explain your reasoning.`,
});

const projectRecommendationFlow = ai.defineFlow(
  {
    name: 'projectRecommendationFlow',
    inputSchema: ProjectRecommendationInputSchema,
    outputSchema: ProjectRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await projectRecommendationPrompt(input);
    return output;
  }
);

// Exported wrapper function for the component
async function generateProjectRecommendation(input) {
  return projectRecommendationFlow(input);
}
exports.generateProjectRecommendation = generateProjectRecommendation;


// 2. Contact Form Email Flow
//----------------------------------------------------------------

const ContactFormInputSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    message: z.string(),
});

const sendEmailTool = ai.defineTool(
  {
    name: 'sendEmailTool',
    description: 'Sends an email to the portfolio owner and a thank you email to the user. This is a placeholder and does not actually send an email.',
    inputSchema: z.object({
      name: z.string().describe('The name of the person sending the message.'),
      email: z.string().email().describe('The email address of the sender.'),
      message: z.string().describe('The content of the message.'),
    }),
    outputSchema: z.object({ success: z.boolean() }),
  },
  async (input) => {
    console.log('--- SIMULATING EMAIL SENDING ---');
    console.log('Email to Portfolio Owner:');
    console.log('Recipient: aayushpatidar047@gmail.com');
    console.log(`From: "${input.name}" <${input.email}>`);
    console.log('Message:', input.message);
    console.log('---------------------------------');
    console.log('Confirmation Email to User:');
    console.log(`Recipient: ${input.email}`);
    console.log('Subject: Thank you for your message!');
    console.log('Message: Hi ' + input.name + ', Thanks for reaching out. I have received your message and will get back to you soon.');
    console.log('---------------------------------');
    return { success: true };
  }
);

const contactFormFlow = ai.defineFlow(
  {
    name: 'contactFormFlow',
    inputSchema: ContactFormInputSchema,
    outputSchema: z.object({ success: z.boolean() }),
  },
  async (input) => {
    await ai.generate({
      prompt: `The user ${input.name} (${input.email}) has sent the following message: "${input.message}". Use the sendEmailTool to send this message to the owner and a thank you confirmation to the user.`,
      tools: [sendEmailTool],
      model: 'googleai/gemini-2.5-flash',
    });
    // For this simulation, we'll just assume the tool call was successful.
    return { success: true };
  }
);

// Exported wrapper function for the component
async function sendContactEmail(input) {
  return contactFormFlow(input);
}
exports.sendContactEmail = sendContactEmail;
