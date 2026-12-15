/**
 * Uzbek number formatting helpers: space thousands separator, comma decimal separator.
 */
export function formatUzNumber(value: number, decimals = 0): string {
  const fixed = value.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (decimals > 0 && decPart !== undefined) {
    return `${formattedInt},${decPart}`;
  }
  return formattedInt;
}

export function formatSignedDelta(value: number): string {
  if (value > 0) return `+${formatUzNumber(value)}`;
  if (value < 0) return `−${formatUzNumber(Math.abs(value))}`;
  return '0';
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
