// Week 14: cash-use data. These two small files come from a different survey than the FDIC
// data: the Federal Reserve Bank of Atlanta's Survey and Diary of Consumer Payment Choice,
// October 2025 (about 5,100 people who recorded their payments for three days).

export const CASH_URL = `${import.meta.env.BASE_URL}data/digital-payments/cash_use_2025.csv`;
export const CASH_TREND_URL = `${import.meta.env.BASE_URL}data/digital-payments/cash_trend_2015_2025.csv`;

// Cash as a share of all payments (by number), in percent, for one group.
export interface CashRow {
  dimension: string;
  group: string;
  share: number;
  lo: number;
  hi: number;
  people: number;
  payments: number;
}

// Published national share of payments by type of payment, one value per year.
export interface CashTrendPoint {
  instrument: string;
  year: number;
  share: number;
}

export interface CashData {
  rows: CashRow[];
  trend: CashTrendPoint[];
}

export function parseCash(text: string): CashRow[] {
  const out: CashRow[] = [];
  for (const line of text.trim().split(/\r?\n/).slice(1)) {
    // Group names never contain commas, so a plain split is safe for this file.
    const c = line.split(',');
    if (c.length < 7) continue;
    out.push({ dimension: c[0], group: c[1], share: +c[2], lo: +c[3], hi: +c[4], people: +c[5], payments: +c[6] });
  }
  return out;
}

export function parseCashTrend(text: string): CashTrendPoint[] {
  const out: CashTrendPoint[] = [];
  for (const line of text.trim().split(/\r?\n/).slice(1)) {
    const c = line.split(',');
    if (c.length < 3) continue;
    out.push({ instrument: c[0], year: +c[1], share: +c[2] });
  }
  return out;
}
