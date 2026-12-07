import { describe, it, expect } from 'vitest';
import {
  LEDGER_PRESET_OPTIONS,
  getLedgerDateRange,
  formatLocalDateISO,
} from '@/lib/finance/ledger-presets';

describe('Studio Ledger date filter presets', () => {
  it('exposes all 8 required preset options in expected order', () => {
    expect(LEDGER_PRESET_OPTIONS.map((o) => o.label)).toEqual([
      'This Month',
      'Last Month',
      'Last 3 Months',
      'Last 6 Months',
      'This Year',
      'Last Year',
      'This FY',
      'Last FY',
    ]);
  });

  it('formats local dates cleanly without UTC drift', () => {
    expect(formatLocalDateISO(new Date(2026, 11, 1))).toBe('2026-12-01');
    expect(formatLocalDateISO(new Date(2026, 0, 9))).toBe('2026-01-09');
  });

  it('computes all 8 presets accurately for December 2026', () => {
    const dec = new Date(2026, 11, 7); // Dec 7, 2026

    expect(getLedgerDateRange('this_month', dec)).toEqual({
      startDate: '2026-12-01',
      endDate: '2026-12-31',
    });
    expect(getLedgerDateRange('last_month', dec)).toEqual({
      startDate: '2026-11-01',
      endDate: '2026-11-30',
    });
    expect(getLedgerDateRange('last_3_months', dec)).toEqual({
      startDate: '2026-10-01',
      endDate: '2026-12-31',
    });
    expect(getLedgerDateRange('last_6_months', dec)).toEqual({
      startDate: '2026-07-01',
      endDate: '2026-12-31',
    });
    expect(getLedgerDateRange('this_year', dec)).toEqual({
      startDate: '2026-01-01',
      endDate: '2026-12-31',
    });
    expect(getLedgerDateRange('last_year', dec)).toEqual({
      startDate: '2025-01-01',
      endDate: '2025-12-31',
    });
    expect(getLedgerDateRange('this_fy', dec)).toEqual({
      startDate: '2026-04-01',
      endDate: '2027-03-31',
    });
    expect(getLedgerDateRange('last_fy', dec)).toEqual({
      startDate: '2025-04-01',
      endDate: '2026-03-31',
    });
  });

  it('handles January–March (pre-April FY rollover) and leap February accurately', () => {
    const feb2027 = new Date(2027, 1, 10); // Feb 10, 2027

    expect(getLedgerDateRange('last_month', feb2027)).toEqual({
      startDate: '2027-01-01',
      endDate: '2027-01-31',
    });
    expect(getLedgerDateRange('last_3_months', feb2027)).toEqual({
      startDate: '2026-12-01',
      endDate: '2027-02-28',
    });
    expect(getLedgerDateRange('last_6_months', feb2027)).toEqual({
      startDate: '2026-09-01',
      endDate: '2027-02-28',
    });
    expect(getLedgerDateRange('this_fy', feb2027)).toEqual({
      startDate: '2026-04-01',
      endDate: '2027-03-31',
    });
    expect(getLedgerDateRange('last_fy', feb2027)).toEqual({
      startDate: '2025-04-01',
      endDate: '2026-03-31',
    });

    const leapMar2024 = new Date(2024, 2, 5); // Mar 5, 2024
    expect(getLedgerDateRange('last_month', leapMar2024)).toEqual({
      startDate: '2024-02-01',
      endDate: '2024-02-29',
    });
  });
});
