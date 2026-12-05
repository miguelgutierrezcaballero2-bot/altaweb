/**
 * Storefront locale and formatting helpers — unified for Perú (es-PE, PEN).
 */

export const STORE_LOCALE = 'es-PE';
export const STORE_CURRENCY = 'PEN';

/** Formats monetary amounts in Peruvian Soles (S/). */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat(STORE_LOCALE, {
    style: 'currency',
    currency: STORE_CURRENCY,
    maximumFractionDigits: 0,
  }).format(value);
}

/** Formats product ratings with one decimal place (e.g. 4.8). */
export function formatRating(value: number): string {
  return new Intl.NumberFormat(STORE_LOCALE, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

/** Formats an ISO/Date timestamp with date and time in es-PE. */
export function formatDateTime(value: Date | string): string {
  return new Intl.DateTimeFormat(STORE_LOCALE, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

/** Formats an ISO/Date value as a medium date in es-PE. */
export function formatDate(value: Date | string): string {
  return new Intl.DateTimeFormat(STORE_LOCALE, {
    dateStyle: 'medium',
  }).format(new Date(value));
}

/** Formats an ISO/Date value as a short day/month label in es-PE. */
export function formatShortDate(value: Date | string): string {
  return new Intl.DateTimeFormat(STORE_LOCALE, {
    day: '2-digit',
    month: 'short',
  }).format(new Date(value));
}
