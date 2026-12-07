import { describe, it, expect } from 'vitest';
import {
  extractHideItemPrices,
  cleanInternalNotes,
  encodeHideItemPricesInNotes,
  isMissingHideItemPricesColumnError,
} from '@/lib/sales/hide-item-prices';

describe('hide-item-prices utility', () => {
  describe('extractHideItemPrices', () => {
    it('returns false for null or undefined row', () => {
      expect(extractHideItemPrices(null)).toBe(false);
      expect(extractHideItemPrices(undefined)).toBe(false);
    });

    it('reads explicit boolean column value when present', () => {
      expect(extractHideItemPrices({ hide_item_prices: true })).toBe(true);
      expect(extractHideItemPrices({ hide_item_prices: false })).toBe(false);
    });

    it('falls back to internal_notes marker when column is undefined', () => {
      expect(
        extractHideItemPrices({
          internal_notes: 'Client requested consolidated pricing.\n<!-- HIDE_ITEM_PRICES:true -->',
        })
      ).toBe(true);
      expect(
        extractHideItemPrices({
          internal_notes: '<!-- HIDE_ITEM_PRICES:false -->',
        })
      ).toBe(false);
      expect(extractHideItemPrices({ internal_notes: 'Regular studio note' })).toBe(false);
    });
  });

  describe('cleanInternalNotes & encodeHideItemPricesInNotes', () => {
    it('encodes hide=true marker while preserving existing notes', () => {
      const encoded = encodeHideItemPricesInNotes('VIP couple', true);
      expect(encoded).toBe('VIP couple\n<!-- HIDE_ITEM_PRICES:true -->');
      expect(cleanInternalNotes(encoded)).toBe('VIP couple');
    });

    it('encodes hide=true without leading newline when notes empty', () => {
      const encoded = encodeHideItemPricesInNotes(null, true);
      expect(encoded).toBe('<!-- HIDE_ITEM_PRICES:true -->');
      expect(cleanInternalNotes(encoded)).toBeNull();
    });

    it('removes marker cleanly when hide=false', () => {
      const existing = 'VIP couple\n<!-- HIDE_ITEM_PRICES:true -->';
      expect(encodeHideItemPricesInNotes(existing, false)).toBe('VIP couple');
      expect(encodeHideItemPricesInNotes('<!-- HIDE_ITEM_PRICES:true -->', false)).toBeNull();
    });
  });

  describe('isMissingHideItemPricesColumnError', () => {
    it('detects PGRST204 and Postgres 42703 missing column errors', () => {
      expect(isMissingHideItemPricesColumnError({ code: 'PGRST204', message: '' })).toBe(true);
      expect(isMissingHideItemPricesColumnError({ code: '42703', message: '' })).toBe(true);
      expect(
        isMissingHideItemPricesColumnError({
          message: "Could not find the 'hide_item_prices' column of 'quotations' in the schema cache",
        })
      ).toBe(true);
      expect(isMissingHideItemPricesColumnError({ code: '23505', message: 'duplicate key' })).toBe(
        false
      );
      expect(isMissingHideItemPricesColumnError(null)).toBe(false);
    });
  });
});
