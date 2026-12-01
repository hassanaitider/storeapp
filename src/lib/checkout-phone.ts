import type { CountryCode } from "@/lib/types";

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function isValidCheckoutPhone(phone: string, country: CountryCode): boolean {
  return Boolean(phone.trim()) && (country !== "MA" || digitsOnly(phone).length === 10);
}
