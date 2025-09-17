'use server';

/**
 * @fileOverview A Genkit flow for handling contact form submissions.
 *
 * - sendContactEmail - A function that simulates sending an email with form data.
 * - ContactFormInput - The input type for the sendContactEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ContactFormInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message.'),
  email: z.string().email().describe('The email address of the sender.'),
  message: z.string().describe('The content of the message.'),
});

export type ContactFormInput = z.infer<typeof ContactFormInputSchema>;

// This is an exported wrapper function that can be called from server components.
export async function sendContactEmail(input: ContactFormInput): Promise<{ success: boolean }> {
  return contactFormFlow(input);
}

// NOTE: In a real-world application, you would replace this with a proper email service
// like Nodemailer, SendGrid, or Resend. This is a placeholder for demonstration.
const sendEmailTool = ai.defineTool(
  {
    name: 'sendEmailTool',
    description: 'Sends an email. This is a placeholder and does not actually send an email.',
    inputSchema: ContactFormInputSchema,
    outputSchema: z.object({ success: z.boolean() }),
  },
  async (input) => {
    console.log('Simulating email sending...');
    console.log('Recipient: aayush.patidar@example.com'); // Your email
    console.log('From:', input.name, `<${input.email}>`);
    console.log('Message:', input.message);
    
    // Here you would add your email sending logic.
    // For example, using Nodemailer:
    // const transporter = nodemailer.createTransport({ ... });
    // await transporter.sendMail({
    //   from: `"${input.name}" <your-sender-email@example.com>`,
    //   to: "aayush.patidar@example.com",
    //   subject: `New message from ${input.name} via portfolio`,
    //   text: input.message,
    //   replyTo: input.email
    // });

    console.log('Simulating thank you email to user...');
    console.log('Recipient:', input.email);
    console.log('Message: Thank you for your message! I will get back to you soon.');

    // Simulate success.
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
    const { output } = await ai.generate({
        prompt: `The user ${input.name} has sent a message. Use the sendEmailTool to process it.`,
        tools: [sendEmailTool],
        model: 'googleai/gemini-2.5-flash',
    });

    if (output) {
      return { success: true };
    }
    
    return { success: false };
  }
);
