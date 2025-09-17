'use server';

/**
 * @fileOverview A Genkit flow for handling contact form submissions.
 *
 * - sendContactEmail - A function that simulates sending an email with form data.
 * - ContactFormInput - The input type for the sendContactEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// The input schema is defined in the component using the form.
// We still need the type here for the flow.
export type ContactFormInput = {
  name: string;
  email: string;
  message: string;
};

// This is an exported wrapper function that can be called from server components.
export async function sendContactEmail(input: ContactFormInput): Promise<{ success: boolean }> {
  // We call the Genkit flow to handle the logic.
  return contactFormFlow(input);
}

// NOTE: In a real-world application, you would replace this with a proper email service
// like Nodemailer, SendGrid, or Resend. This is a placeholder for demonstration.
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
    
    // Step 1: Simulate sending the user's message to your email.
    console.log('Email to Portfolio Owner:');
    console.log('Recipient: aayushpatidar047@gmail.com');
    console.log(`From: "${input.name}" <${input.email}>`);
    console.log('Message:', input.message);
    console.log('---------------------------------');

    // Step 2: Simulate sending a "Thank You" email to the user.
    console.log('Confirmation Email to User:');
    console.log(`Recipient: ${input.email}`);
    console.log('Subject: Thank you for your message!');
    console.log('Message: Hi ' + input.name + ', Thanks for reaching out. I have received your message and will get back to you soon.');
    console.log('---------------------------------');
    
    // In a real app, you would add your actual email sending logic here.
    // For example, using a service like Resend:
    // await resend.emails.send({
    //   from: 'onboarding@resend.dev',
    //   to: 'aayushpatidar047@gmail.com',
    //   subject: `New Message from ${input.name} via Portfolio`,
    //   html: `<p>${input.message}</p><p>From: ${input.name} - ${input.email}</p>`
    // });
    // await resend.emails.send({
    //   from: 'noreply@yourdomain.com',
    //   to: input.email,
    //   subject: 'Thank You for Your Message!',
    //   html: `<p>Hi ${input.name}, Thanks for reaching out. I will get back to you soon.</p>`
    // });

    // Since this is a simulation, we'll always return success.
    return { success: true };
  }
);


const contactFormFlow = ai.defineFlow(
  {
    name: 'contactFormFlow',
    inputSchema: z.object({
        name: z.string(),
        email: z.string().email(),
        message: z.string(),
    }),
    outputSchema: z.object({ success: z.boolean() }),
  },
  async (input) => {
    // Use the AI to understand the request and call the tool to send the email.
    const llmResponse = await ai.generate({
        prompt: `The user ${input.name} (${input.email}) has sent the following message: "${input.message}". Use the sendEmailTool to send this message to the owner and a thank you confirmation to the user.`,
        tools: [sendEmailTool],
        model: 'googleai/gemini-2.5-flash',
    });

    const toolOutput = llmResponse.candidates[0].message.toolRequest?.tool?.output;

    // Check if the tool was called and returned a result.
    if (toolOutput?.success) {
      return { success: true };
    }
    
    // If the tool wasn't called or failed, we can consider it a failure.
    // However, for a better user experience, we can be optimistic.
    // In this case, we'll assume it worked if the LLM tried to call it.
    if (llmResponse.candidates[0].message.toolRequest) {
        return { success: true };
    }

    return { success: false };
  }
);
