import { z } from "zod";

/**
 * Validation schemas using Zod
 */

// Email validation
export const emailSchema = z.string().email("Ungültige E-Mail-Adresse");

// Password validation (min 8 chars, 1 uppercase, 1 lowercase, 1 number)
export const passwordSchema = z
  .string()
  .min(8, "Passwort muss mindestens 8 Zeichen lang sein")
  .regex(/[A-Z]/, "Passwort muss mindestens einen Großbuchstaben enthalten")
  .regex(/[a-z]/, "Passwort muss mindestens einen Kleinbuchstaben enthalten")
  .regex(/[0-9]/, "Passwort muss mindestens eine Zahl enthalten");

// Austrian phone number validation
export const phoneSchema = z
  .string()
  .regex(
    /^(\+43|0043|0)[1-9]\d{1,12}$/,
    "Ungültige österreichische Telefonnummer"
  );

// Postal code validation (Austrian)
export const postalCodeSchema = z
  .string()
  .regex(/^\d{4}$/, "Postleitzahl muss 4 Ziffern haben");

// Newsletter signup schema
export const newsletterSchema = z.object({
  email: emailSchema,
  consent: z.boolean().refine((val) => val === true, {
    message: "Bitte stimmen Sie den Datenschutzbestimmungen zu",
  }),
});

// Contact form schema
export const contactSchema = z.object({
  name: z.string().min(2, "Name muss mindestens 2 Zeichen lang sein"),
  email: emailSchema,
  subject: z.string().min(5, "Betreff muss mindestens 5 Zeichen lang sein"),
  message: z.string().min(20, "Nachricht muss mindestens 20 Zeichen lang sein"),
});

// Address schema
export const addressSchema = z.object({
  firstName: z.string().min(2, "Vorname erforderlich"),
  lastName: z.string().min(2, "Nachname erforderlich"),
  street: z.string().min(5, "Straße und Hausnummer erforderlich"),
  city: z.string().min(2, "Stadt erforderlich"),
  postalCode: postalCodeSchema,
  country: z.string().default("AT"),
  phone: phoneSchema.optional(),
});

// Checkout schema
export const checkoutSchema = z.object({
  email: emailSchema,
  shippingAddress: addressSchema,
  billingAddress: addressSchema.optional(),
  useSameAddress: z.boolean().default(true),
  shippingMethod: z.enum(["standard", "express"]),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "Bitte akzeptieren Sie die AGB",
  }),
});

// Product review schema
export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  title: z.string().min(5, "Titel muss mindestens 5 Zeichen lang sein"),
  comment: z.string().min(20, "Bewertung muss mindestens 20 Zeichen lang sein"),
  name: z.string().min(2, "Name erforderlich"),
  email: emailSchema,
  wouldRecommend: z.boolean().default(true),
});

// Export types
export type NewsletterFormData = z.infer<typeof newsletterSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
export type AddressFormData = z.infer<typeof addressSchema>;
export type CheckoutFormData = z.infer<typeof checkoutSchema>;
export type ReviewFormData = z.infer<typeof reviewSchema>;
