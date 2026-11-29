import { ServiceUnit } from '@/types/sales';

/**
 * Normalizes any service unit to the canonical PostgreSQL service_unit enum value.
 * PostgreSQL Enum: 'per_event' | 'per_day' | 'per_hour' | 'per_unit'
 */
export function toDbServiceUnit(
  unit?: string | null
): 'per_event' | 'per_day' | 'per_hour' | 'per_unit' {
  switch (unit) {
    case 'day':
    case 'per_day':
      return 'per_day';
    case 'hour':
    case 'per_hour':
      return 'per_hour';
    case 'event':
    case 'session':
    case 'per_event':
      return 'per_event';
    case 'item':
    case 'unit':
    case 'fixed':
    case 'per_unit':
    default:
      return 'per_unit';
  }
}

/**
 * Normalizes any service category to the canonical PostgreSQL service_category enum value.
 * PostgreSQL Enum: 'photography' | 'videography' | 'drone' | 'album' | 'editing' | 'travel' | 'miscellaneous'
 */
export function toDbServiceCategory(
  category?: string | null
): 'photography' | 'videography' | 'drone' | 'album' | 'editing' | 'travel' | 'miscellaneous' {
  switch (category) {
    case 'cinematography':
    case 'videography':
      return 'videography';
    case 'other':
    case 'miscellaneous':
      return 'miscellaneous';
    case 'travel':
      return 'travel';
    case 'photography':
      return 'photography';
    case 'drone':
      return 'drone';
    case 'album':
      return 'album';
    case 'editing':
      return 'editing';
    default:
      return 'miscellaneous';
  }
}

/**
 * Formats a service unit code into human-friendly editorial label.
 */
export function formatServiceUnit(unit?: string | null): string {
  if (!unit) return '';
  switch (unit) {
    case 'per_day':
    case 'day':
      return 'Per Day';
    case 'per_hour':
    case 'hour':
      return 'Per Hour';
    case 'per_event':
    case 'event':
    case 'session':
      return 'Per Event';
    case 'per_unit':
    case 'unit':
    case 'item':
    case 'fixed':
      return 'Per Unit';
    default:
      return unit.replace(/_/g, ' ');
  }
}

/**
 * Normalizes a service unit value for form dropdown selection.
 */
export function normalizeServiceUnit(unit?: string | null): ServiceUnit {
  switch (unit) {
    case 'item':
    case 'fixed':
    case 'per_unit':
      return 'per_unit';
    case 'day':
    case 'per_day':
      return 'per_day';
    case 'hour':
    case 'per_hour':
      return 'per_hour';
    case 'session':
    case 'event':
    case 'per_event':
      return 'per_event';
    default:
      return 'per_day';
  }
}
