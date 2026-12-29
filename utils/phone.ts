/** Maximum characters for an international phone number: leading "+" + up to 15 digits (E.164). */
export const MAX_PHONE_LENGTH = 16;

/** Strict E.164 pattern requiring a leading "+", non-zero country code, and 10 to 15 total digits. */
export const PHONE_E164_REGEX = /^\+[1-9]\d{9,14}$/;

/**
 * Sanitizes live phone input so only an optional leading "+" and digits are accepted,
 * capped at 15 digits (16 characters including "+").
 */
export function sanitizePhoneInput(raw: string): string {
  const trimmed = raw.trimStart();
  const hasPlus = trimmed.startsWith("+");
  const digitsOnly = trimmed.replace(/\D/g, "").slice(0, 15);
  return hasPlus ? `+${digitsOnly}` : digitsOnly;
}

export function isValidPhoneE164(phone: string): boolean {
  return PHONE_E164_REGEX.test(phone.trim());
}

export const PHONE_VALIDATION_MESSAGE =
  "Enter a valid phone number starting with + and country code (e.g. +919303707049, 10–15 digits).";
