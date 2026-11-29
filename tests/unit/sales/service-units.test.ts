import { describe, it, expect } from 'vitest';
import {
  toDbServiceUnit,
  toDbServiceCategory,
  formatServiceUnit,
  normalizeServiceUnit,
} from '@/lib/sales/service-units';

describe('service-units utility', () => {
  describe('toDbServiceUnit', () => {
    it('maps day and per_day to per_day', () => {
      expect(toDbServiceUnit('day')).toBe('per_day');
      expect(toDbServiceUnit('per_day')).toBe('per_day');
    });

    it('maps hour and per_hour to per_hour', () => {
      expect(toDbServiceUnit('hour')).toBe('per_hour');
      expect(toDbServiceUnit('per_hour')).toBe('per_hour');
    });

    it('maps event, session, and per_event to per_event', () => {
      expect(toDbServiceUnit('event')).toBe('per_event');
      expect(toDbServiceUnit('session')).toBe('per_event');
      expect(toDbServiceUnit('per_event')).toBe('per_event');
    });

    it('maps item, unit, fixed, and per_unit to per_unit', () => {
      expect(toDbServiceUnit('item')).toBe('per_unit');
      expect(toDbServiceUnit('unit')).toBe('per_unit');
      expect(toDbServiceUnit('fixed')).toBe('per_unit');
      expect(toDbServiceUnit('per_unit')).toBe('per_unit');
    });

    it('defaults unknown or null unit to per_unit', () => {
      expect(toDbServiceUnit(null)).toBe('per_unit');
      expect(toDbServiceUnit(undefined)).toBe('per_unit');
      expect(toDbServiceUnit('custom')).toBe('per_unit');
    });
  });

  describe('toDbServiceCategory', () => {
    it('maps cinematography to videography', () => {
      expect(toDbServiceCategory('cinematography')).toBe('videography');
      expect(toDbServiceCategory('videography')).toBe('videography');
    });

    it('maps other to miscellaneous', () => {
      expect(toDbServiceCategory('other')).toBe('miscellaneous');
      expect(toDbServiceCategory('miscellaneous')).toBe('miscellaneous');
    });

    it('preserves native PostgreSQL categories', () => {
      expect(toDbServiceCategory('photography')).toBe('photography');
      expect(toDbServiceCategory('drone')).toBe('drone');
      expect(toDbServiceCategory('album')).toBe('album');
      expect(toDbServiceCategory('editing')).toBe('editing');
      expect(toDbServiceCategory('travel')).toBe('travel');
    });

    it('defaults unknown or null category to miscellaneous', () => {
      expect(toDbServiceCategory(null)).toBe('miscellaneous');
      expect(toDbServiceCategory(undefined)).toBe('miscellaneous');
      expect(toDbServiceCategory('unknown')).toBe('miscellaneous');
    });
  });

  describe('formatServiceUnit', () => {
    it('returns empty string for null or empty input', () => {
      expect(formatServiceUnit(null)).toBe('');
      expect(formatServiceUnit('')).toBe('');
    });

    it('formats days', () => {
      expect(formatServiceUnit('day')).toBe('Per Day');
      expect(formatServiceUnit('per_day')).toBe('Per Day');
    });

    it('formats hours', () => {
      expect(formatServiceUnit('hour')).toBe('Per Hour');
      expect(formatServiceUnit('per_hour')).toBe('Per Hour');
    });

    it('formats events and sessions', () => {
      expect(formatServiceUnit('event')).toBe('Per Event');
      expect(formatServiceUnit('session')).toBe('Per Event');
      expect(formatServiceUnit('per_event')).toBe('Per Event');
    });

    it('formats items and units', () => {
      expect(formatServiceUnit('item')).toBe('Per Unit');
      expect(formatServiceUnit('unit')).toBe('Per Unit');
      expect(formatServiceUnit('fixed')).toBe('Per Unit');
      expect(formatServiceUnit('per_unit')).toBe('Per Unit');
    });

    it('replaces underscores for arbitrary string', () => {
      expect(formatServiceUnit('custom_unit')).toBe('custom unit');
    });
  });

  describe('normalizeServiceUnit', () => {
    it('normalizes item, fixed, per_unit to per_unit', () => {
      expect(normalizeServiceUnit('item')).toBe('per_unit');
      expect(normalizeServiceUnit('fixed')).toBe('per_unit');
      expect(normalizeServiceUnit('per_unit')).toBe('per_unit');
    });

    it('normalizes day and per_day to per_day', () => {
      expect(normalizeServiceUnit('day')).toBe('per_day');
      expect(normalizeServiceUnit('per_day')).toBe('per_day');
    });

    it('normalizes hour and per_hour to per_hour', () => {
      expect(normalizeServiceUnit('hour')).toBe('per_hour');
      expect(normalizeServiceUnit('per_hour')).toBe('per_hour');
    });

    it('normalizes session and per_event to per_event', () => {
      expect(normalizeServiceUnit('session')).toBe('per_event');
      expect(normalizeServiceUnit('event')).toBe('per_event');
      expect(normalizeServiceUnit('per_event')).toBe('per_event');
    });

    it('defaults unknown to per_day', () => {
      expect(normalizeServiceUnit('unknown')).toBe('per_day');
      expect(normalizeServiceUnit(null)).toBe('per_day');
    });
  });
});
