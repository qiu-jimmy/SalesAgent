export function isNonEmpty(value: string): boolean {
  return !!value && value.trim().length > 0;
}

export function isMainlandPhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone);
}

export function normalizeInput(value: string): string {
  return (value || '').trim();
}
