const arNumberFormatter = new Intl.NumberFormat("ar-SA", {
  useGrouping: false,
});

export function toArabicDigits(value: number): string {
  return arNumberFormatter.format(value);
}

/**
 * Formats 0-based page index (0..99) into zero-padded Arabic-Indic numbers:
 * ٠١ .. ٩٩, ١٠٠
 */
export function toArabicChapterNumber(indexZeroBased: number): string {
  const num = indexZeroBased + 1;
  if (num < 10) {
    return `٠${toArabicDigits(num)}`;
  }
  return toArabicDigits(num);
}
