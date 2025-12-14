import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY || "");

async function sendContactEmail(contactData: {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  service?: string | null;
  message: string;
}) {
  const recipientEmail = process.env.CONTACT_EMAIL || "mondaytosin13@gmail.com";
  
  const msg = {
    to: recipientEmail,
    from: recipientEmail,
    subject: `New Contact Form Submission from ${contactData.name}`,
    text: `
New contact form submission:

Name: ${contactData.name}
Email: ${contactData.email}
Phone: ${contactData.phone || "Not provided"}
Company: ${contactData.company || "Not provided"}
Service Interested In: ${contactData.service || "Not specified"}

Message:
${contactData.message}
    `,
    html: `
<h2>New Contact Form Submission</h2>
<table style="border-collapse: collapse; width: 100%; max-width: 600px;">
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Name</td>
    <td style="padding: 10px; border: 1px solid #ddd;">${contactData.name}</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Email</td>
    <td style="padding: 10px; border: 1px solid #ddd;"><a href="mailto:${contactData.email}">${contactData.email}</a></td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Phone</td>
    <td style="padding: 10px; border: 1px solid #ddd;">${contactData.phone || "Not provided"}</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Company</td>
    <td style="padding: 10px; border: 1px solid #ddd;">${contactData.company || "Not provided"}</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Service Interested In</td>
    <td style="padding: 10px; border: 1px solid #ddd;">${contactData.service || "Not specified"}</td>
  </tr>
</table>
<h3>Message:</h3>
<p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${contactData.message}</p>
    `,
  };

  await sgMail.send(msg);
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const result = insertContactSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          message: validationError.message 
        });
      }

      const contact = await storage.createContact(result.data);
      
      try {
        await sendContactEmail(result.data);
      } catch (emailError) {
        console.error("Error sending email notification:", emailError);
      }
      
      return res.status(201).json({ 
        message: "Thank you for contacting us! We'll get back to you within 24 hours.",
        id: contact.id 
      });
    } catch (error) {
      console.error("Error creating contact:", error);
      return res.status(500).json({ 
        message: "Something went wrong. Please try again later." 
      });
    }
  });

  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      return res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      return res.status(500).json({ 
        message: "Something went wrong. Please try again later." 
      });
    }
  });

  return httpServer;
}
