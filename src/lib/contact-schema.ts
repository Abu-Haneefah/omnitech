import { z } from "zod";
import { site } from "@/src/config/site";

export const contactSchema = z.object({
  service: z
    .string()
    .refine((value) => site.services.includes(value), "Choose a service."),
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number must be 40 characters or fewer.")
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().trim().max(200).default(""),
});

export type ContactFormValues = z.output<typeof contactSchema>;
export type ContactFormInput = z.input<typeof contactSchema>;
