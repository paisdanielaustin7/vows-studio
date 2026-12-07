const HIDE_PRICES_MARKER_REGEX = /\s*<!--\s*HIDE_ITEM_PRICES:(true|false)\s*-->\s*/gi;

/**
 * Resolves the persisted `hideItemPrices` boolean from either the dedicated
 * DB column (`hide_item_prices`) or a fallback HTML comment marker in `internal_notes`
 * when operating before migration 032 has been applied.
 */
export function extractHideItemPrices(row?: {
  hide_item_prices?: boolean | null;
  internal_notes?: string | null;
} | null): boolean {
  if (!row) return false;
  if (typeof row.hide_item_prices === 'boolean') {
    return row.hide_item_prices;
  }
  if (typeof row.internal_notes === 'string') {
    const match = row.internal_notes.match(/<!--\s*HIDE_ITEM_PRICES:(true|false)\s*-->/i);
    if (match) {
      return match[1].toLowerCase() === 'true';
    }
  }
  return false;
}

/**
 * Strips the internal hide-item-prices metadata marker from internal_notes for clean UI display.
 */
export function cleanInternalNotes(notes?: string | null): string | null {
  if (!notes) return null;
  const cleaned = notes.replace(HIDE_PRICES_MARKER_REGEX, '').trim();
  return cleaned.length > 0 ? cleaned : null;
}

/**
 * Encodes the hide_item_prices preference into internal_notes as a schema-cache-resilient fallback.
 */
export function encodeHideItemPricesInNotes(
  existingNotes: string | null | undefined,
  hideItemPrices: boolean
): string | null {
  const base = cleanInternalNotes(existingNotes);
  if (!hideItemPrices) {
    return base;
  }
  return base ? `${base}\n<!-- HIDE_ITEM_PRICES:true -->` : '<!-- HIDE_ITEM_PRICES:true -->';
}

/**
 * Detects PostgREST / Postgres errors caused by missing `hide_item_prices` column
 * prior to applying migration 032.
 */
export function isMissingHideItemPricesColumnError(error: {
  code?: string;
  message?: string;
} | null | undefined): boolean {
  if (!error) return false;
  if (error.code === 'PGRST204' || error.code === '42703') return true;
  const msg = (error.message || '').toLowerCase();
  return (
    msg.includes('hide_item_prices') &&
    (msg.includes('schema cache') || msg.includes('column') || msg.includes('does not exist'))
  );
}
