export type FormatCurrencyOptions = {
  locale?: string;
  currency?: string;
  maximumFractionDigits?: number;
  minimumFractionDigits?: number;
};

export function formatCurrency(value: number, options: FormatCurrencyOptions = {}): string {
  const {
    locale = "en-US",
    currency = "USD",
    maximumFractionDigits,
    minimumFractionDigits,
  } = options;

  assertFiniteNumber(value, "value");

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits,
    minimumFractionDigits,
  }).format(value);
}

export function formatNumber(value: number, locale = "en-US"): string {
  assertFiniteNumber(value, "value");

  return new Intl.NumberFormat(locale).format(value);
}

function assertFiniteNumber(value: number, fieldName: string): void {
  if (!Number.isFinite(value)) {
    throw new TypeError(`${fieldName} must be a finite number`);
  }
}
