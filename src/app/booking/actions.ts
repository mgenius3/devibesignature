"use server";

import { randomInt } from "node:crypto";
import { Resend } from "resend";
import { site } from "@/content/site";
import { bookingRequestSchema, requestAsText, type BookingRequestInput } from "@/lib/booking";

export type BookingResult =
  | { ok: false; message: string; fields: Record<string, string> }
  | {
      ok: true;
      reference: string;
      /** The full request as plain text, for copying or WhatsApp. */
      text: string;
      /** "sent" only when the email provider accepted it. */
      delivery: "sent" | "failed" | "not-set-up";
      whatsappUrl: string | null;
    };

// No 0/O or 1/I, so a reference is easy to read out over the phone.
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const newReference = () =>
  `DV-${Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("")}`;

async function deliver(reference: string, text: string, guest: { name: string; email: string }) {
  const { RESEND_API_KEY, BOOKING_FROM, BOOKING_TO } = process.env;
  if (!RESEND_API_KEY || !BOOKING_FROM || !BOOKING_TO) return "not-set-up" as const;
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: BOOKING_FROM,
      to: BOOKING_TO,
      replyTo: guest.email,
      subject: `Booking request ${reference} from ${guest.name}`,
      text,
    });
    if (!error) return "sent" as const;
    console.error("Booking email rejected", reference, error.name);
  } catch (error) {
    console.error("Booking email failed", reference, error instanceof Error ? error.name : "unknown");
  }
  return "failed" as const;
}

/**
 * Public endpoint: everything from the browser is checked again here, and the
 * total is worked out from our own prices, never from what was sent.
 */
export async function sendBookingRequest(
  input: BookingRequestInput,
  /** Hidden field that people never see. Bots fill it in. */
  trap: string,
): Promise<BookingResult> {
  const parsed = bookingRequestSchema.safeParse(input);
  if (trap || !parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error?.issues ?? []) fields[issue.path.join(".")] ??= issue.message;
    const general = Object.entries(fields).find(([path]) => !path.startsWith("guest."))?.[1];
    return { ok: false, message: general ?? "Please check the details below and try again.", fields };
  }

  const reference = newReference();
  const text = requestAsText(reference, parsed.data);
  const digits = site.whatsapp.replace(/\D/g, "");
  return {
    ok: true,
    reference,
    text,
    delivery: await deliver(reference, text, parsed.data.guest),
    whatsappUrl: digits ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : null,
  };
}
