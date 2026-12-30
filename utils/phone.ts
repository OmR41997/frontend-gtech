/** Maximum characters for an international phone number: leading "+" + up to 15 digits (E.164). */
export const MAX_PHONE_LENGTH = 16;

/** Strict E.164 pattern requiring a leading "+", non-zero country code, and 10 to 15 total digits. */
export const PHONE_E164_REGEX = /^\+[1-9]\d{9,14}$/;

export interface CountryDialInfo {
  code: string;
  country: string;
  label: string;
}

const KNOWN_DIAL_CODES: CountryDialInfo[] = [
  { code: "971", country: "UAE", label: "AE" },
  { code: "966", country: "Saudi Arabia", label: "SA" },
  { code: "974", country: "Qatar", label: "QA" },
  { code: "968", country: "Oman", label: "OM" },
  { code: "965", country: "Kuwait", label: "KW" },
  { code: "973", country: "Bahrain", label: "BH" },
  { code: "977", country: "Nepal", label: "NP" },
  { code: "880", country: "Bangladesh", label: "BD" },
  { code: "91", country: "India", label: "IN" },
  { code: "94", country: "Sri Lanka", label: "LK" },
  { code: "92", country: "Pakistan", label: "PK" },
  { code: "65", country: "Singapore", label: "SG" },
  { code: "60", country: "Malaysia", label: "MY" },
  { code: "61", country: "Australia", label: "AU" },
  { code: "44", country: "United Kingdom", label: "GB" },
  { code: "49", country: "Germany", label: "DE" },
  { code: "33", country: "France", label: "FR" },
  { code: "39", country: "Italy", label: "IT" },
  { code: "34", country: "Spain", label: "ES" },
  { code: "86", country: "China", label: "CN" },
  { code: "81", country: "Japan", label: "JP" },
  { code: "82", country: "South Korea", label: "KR" },
  { code: "27", country: "South Africa", label: "ZA" },
  { code: "55", country: "Brazil", label: "BR" },
  { code: "64", country: "New Zealand", label: "NZ" },
  { code: "1", country: "US / Canada", label: "US/CA" },
];

const DEFAULT_COUNTRY_CODE = "91";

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

function matchDialCode(digits: string): CountryDialInfo | null {
  for (const entry of KNOWN_DIAL_CODES) {
    if (digits.startsWith(entry.code)) {
      return entry;
    }
  }
  return null;
}

export interface NormalizedPhoneResult {
  e164: string;
  country: CountryDialInfo | null;
  isValid: boolean;
}

/**
 * Automatically identifies the country code from the user's phone input without
 * forcing them to type "+" or a country prefix:
 * - "+..." or "00..." -> keeps international prefix
 * - 10-digit local number -> defaults to India (+91)
 * - 11-digit number starting with "0" -> strips trunk "0" and applies India (+91)
 * - 11–15 digits matching a known country dial code -> prepends "+"
 */
export function normalizePhoneAuto(
  raw: string,
  defaultCountryCode = DEFAULT_COUNTRY_CODE,
): NormalizedPhoneResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { e164: "", country: null, isValid: false };
  }

  const digits = trimmed.replace(/\D/g, "");
  if (!digits) {
    return { e164: "", country: null, isValid: false };
  }

  let candidate = "";

  if (trimmed.startsWith("+")) {
    candidate = `+${digits}`;
  } else if (digits.startsWith("00") && digits.length > 10) {
    candidate = `+${digits.slice(2)}`;
  } else if (digits.length === 10) {
    candidate = `+${defaultCountryCode}${digits}`;
  } else if (digits.length === 11 && digits.startsWith("0")) {
    candidate = `+${defaultCountryCode}${digits.slice(1)}`;
  } else if (digits.length >= 11 && digits.length <= 15) {
    const matched = matchDialCode(digits);
    candidate = matched
      ? `+${digits}`
      : `+${defaultCountryCode}${digits}`;
  } else {
    candidate = `+${defaultCountryCode}${digits}`;
  }

  const bareDigits = candidate.slice(1);
  const country = matchDialCode(bareDigits);
  const isValid = PHONE_E164_REGEX.test(candidate);

  return { e164: candidate, country, isValid };
}

export function isValidPhoneE164(phone: string): boolean {
  return PHONE_E164_REGEX.test(phone.trim());
}

export const PHONE_VALIDATION_MESSAGE =
  "Please enter a valid phone number (10-digit local or full international number).";
