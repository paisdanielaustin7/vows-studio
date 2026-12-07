export type LedgerPresetKey =
  | 'this_month'
  | 'last_month'
  | 'last_3_months'
  | 'last_6_months'
  | 'this_year'
  | 'last_year'
  | 'this_fy'
  | 'last_fy';

export interface LedgerPresetOption {
  key: LedgerPresetKey;
  label: string;
}

export const LEDGER_PRESET_OPTIONS: LedgerPresetOption[] = [
  { key: 'this_month', label: 'This Month' },
  { key: 'last_month', label: 'Last Month' },
  { key: 'last_3_months', label: 'Last 3 Months' },
  { key: 'last_6_months', label: 'Last 6 Months' },
  { key: 'this_year', label: 'This Year' },
  { key: 'last_year', label: 'Last Year' },
  { key: 'this_fy', label: 'This FY' },
  { key: 'last_fy', label: 'Last FY' },
];

/**
 * Formats a Date into YYYY-MM-DD in local calendar coordinates without UTC drift.
 */
export function formatLocalDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Computes inclusive { startDate, endDate } ISO date strings (YYYY-MM-DD)
 * for any Studio Ledger preset relative to `referenceDate`.
 */
export function getLedgerDateRange(
  preset: LedgerPresetKey,
  referenceDate: Date = new Date()
): { startDate: string; endDate: string } {
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth(); // 0 = Jan, 3 = Apr, 11 = Dec
  const fyStartYear = month >= 3 ? year : year - 1;

  switch (preset) {
    case 'this_month':
      return {
        startDate: formatLocalDateISO(new Date(year, month, 1)),
        endDate: formatLocalDateISO(new Date(year, month + 1, 0)),
      };

    case 'last_month':
      return {
        startDate: formatLocalDateISO(new Date(year, month - 1, 1)),
        endDate: formatLocalDateISO(new Date(year, month, 0)),
      };

    case 'last_3_months':
      return {
        startDate: formatLocalDateISO(new Date(year, month - 2, 1)),
        endDate: formatLocalDateISO(new Date(year, month + 1, 0)),
      };

    case 'last_6_months':
      return {
        startDate: formatLocalDateISO(new Date(year, month - 5, 1)),
        endDate: formatLocalDateISO(new Date(year, month + 1, 0)),
      };

    case 'this_year':
      return {
        startDate: `${year}-01-01`,
        endDate: `${year}-12-31`,
      };

    case 'last_year':
      return {
        startDate: `${year - 1}-01-01`,
        endDate: `${year - 1}-12-31`,
      };

    case 'this_fy':
      return {
        startDate: `${fyStartYear}-04-01`,
        endDate: `${fyStartYear + 1}-03-31`,
      };

    case 'last_fy':
      return {
        startDate: `${fyStartYear - 1}-04-01`,
        endDate: `${fyStartYear}-03-31`,
      };
  }
}
