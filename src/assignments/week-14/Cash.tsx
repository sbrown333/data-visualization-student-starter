import { useState } from 'react';
import { scaleLinear } from 'd3-scale';
import { Tip } from '../week-11/tip';
import type { CashData, CashRow } from './cash';

// "How people pay" view: how much of what people pay for is paid in cash, by age, income and
// whether they have a bank account (Federal Reserve diary survey, October 2025), plus the
// national trend since 2015. It comes from a different survey than the FDIC data, so it is
// not narrowed by the dashboard filters.

const INK = '#37424f';
const GRID = '#dde3e8';
const DOT = '#a8384f';
const BLUE = '#3a6a92';
const TEAL = '#3f9e8f';
const W = 620;
const H = 640;
const L = 150;
const R = 470;
const SECTIONS = ['Age', 'Household income', 'Bank account'];

const pct = (v: number) => `${v.toFixed(1)}%`;

export function CashPanel({ cash }: { cash: CashData }) {
  const [hoverYear, setHoverYear] = useState<number | null>(null);
  const all = cash.rows.find((r) => r.dimension === 'Everyone');
  const noAcct = cash.rows.find((r) => r.group === 'No bank account');
  const hasAcct = cash.rows.find((r) => r.group === 'Has a bank account');
  const x = scaleLinear().domain([0, 70]).range([L, R]);

  // Row layout for the group chart: a small heading, then one row per group.
  let yy = 56;
  const layout: { kind: 'head' | 'row'; label: string; y: number; row?: CashRow }[] = [];
  if (all) {
    layout.push({ kind: 'row', label: 'All consumers', y: yy, row: all });
    yy += 24;
  }
  for (const s of SECTIONS) {
    yy += 6;
    layout.push({ kind: 'head', label: s, y: yy });
    yy += 18;
    for (const r of cash.rows.filter((q) => q.dimension === s)) {
      layout.push({ kind: 'row', label: r.group, y: yy, row: r });
      yy += 20;
    }
  }

  // Trend chart under the groups.
  const T0 = yy + 30;
  const T1 = H - 30;
  const tx = scaleLinear().domain([2015, 2025]).range([L, R]);
  const ty = scaleLinear().domain([0, 70]).range([T1, T0 + 16]);
  const lines = [
    { name: 'Cash', color: DOT },
    { name: 'Payment cards', color: BLUE },
    { name: 'Electronic payments', color: TEAL },
  ].map((l) => ({ ...l, points: cash.trend.filter((p) => p.instrument === l.name).sort((a, b) => a.year - b.year) }));
  // Line ends get a direct label; spread them so the two lines that end close together do not overlap.
  const ends = lines
    .filter((l) => l.points.length > 0)
    .map((l) => ({ name: l.name, color: l.color, y: ty(l.points[l.points.length - 1].share) }))
    .sort((a, b) => a.y - b.y);
  for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 16) ends[k].y = ends[k - 1].y + 16;
  const years = lines[0].points.map((p) => p.year);

  const finding =
    noAcct && hasAcct
      ? `People without a bank account paid in cash for about ${noAcct.share.toFixed(0)}% of payments, against ${hasAcct.share.toFixed(0)}% for people with one.`
      : '';

  return (
    <div className="flex flex-col gap-2 flex-1 min-h-0">
      <p className="text-xs font-semibold" aria-live="polite">
        {finding}
      </p>
      <Tip className="flex-1 min-h-[640px]">
        {(show, hide) => (
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" role="img" aria-label="Cash share of payments by group, and the national trend since 2015" onPointerLeave={() => { hide(); setHoverYear(null); }}>
            <text x={0} y={16} fontSize={14} fontWeight={800} fill={INK}>
              Cash as a share of all payments, by group (October 2025)
            </text>
            {x.ticks(7).map((t) => (
              <g key={t}>
                <line x1={x(t)} x2={x(t)} y1={34} y2={yy - 6} stroke={GRID} />
                <text x={x(t)} y={32} textAnchor="middle" fontSize={12} fill={INK}>
                  {`${t}%`}
                </text>
              </g>
            ))}
            {all && (
              <g>
                <line x1={x(all.share)} x2={x(all.share)} y1={34} y2={yy - 6} stroke={INK} strokeDasharray="5 4" />
              </g>
            )}
            {layout.map((it) =>
              it.kind === 'head' ? (
                <text key={`h-${it.label}`} x={0} y={it.y} dy="0.32em" fontSize={13} fontWeight={800} fill={INK}>
                  {it.label}
                </text>
              ) : (
                <g
                  key={`r-${it.label}`}
                  onPointerMove={(e) => {
                    const r = it.row!;
                    show(e, r.group, [`Cash: ${pct(r.share)} of payments`, `Range: ${pct(r.lo)} to ${pct(r.hi)}`, `${r.people.toLocaleString()} people, ${r.payments.toLocaleString()} payments`]);
                  }}
                >
                  <rect x={0} y={it.y - 11} width={W} height={22} fill="transparent" />
                  <text x={14} y={it.y} dy="0.32em" fontSize={13} fill={INK}>
                    {it.label}
                  </text>
                  <line x1={x(it.row!.lo)} x2={x(it.row!.hi)} y1={it.y} y2={it.y} stroke={DOT} strokeOpacity={0.4} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={x(it.row!.share)} cy={it.y} r={5.5} fill={DOT} />
                  <text x={x(it.row!.hi) + 8} y={it.y} dy="0.32em" fontSize={12} fontWeight={700} fill={INK} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
                    {`${it.row!.share.toFixed(0)}%`}
                  </text>
                </g>
              ),
            )}
            <text x={x(all ? all.share : 0) + 4} y={yy - 0} fontSize={11} fill={INK} opacity={0.8}>
              dashed line = all consumers
            </text>

            <text x={0} y={T0 - 6} fontSize={14} fontWeight={800} fill={INK}>
              How people paid, 2015 to 2025 (share of all payments)
            </text>
            {[0, 20, 40, 60].map((t) => (
              <g key={t}>
                <line x1={L} x2={R} y1={ty(t)} y2={ty(t)} stroke={GRID} />
                <text x={L - 8} y={ty(t)} dy="0.32em" textAnchor="end" fontSize={12} fill={INK}>
                  {`${t}%`}
                </text>
              </g>
            ))}
            {[2015, 2017, 2019, 2021, 2023, 2025].map((yr) => (
              <text key={yr} x={tx(yr)} y={H - 10} textAnchor="middle" fontSize={12} fill={INK}>
                {yr}
              </text>
            ))}
            {hoverYear !== null && <line x1={tx(hoverYear)} x2={tx(hoverYear)} y1={T0 + 16} y2={T1} stroke={INK} strokeOpacity={0.35} />}
            {lines.map((l) => (
              <g key={l.name}>
                <polyline fill="none" stroke={l.color} strokeWidth={l.name === 'Cash' ? 3.5 : 2.5} strokeLinejoin="round" points={l.points.map((p) => `${tx(p.year)},${ty(p.share)}`).join(' ')} />
                {l.points.map((p) => (
                  <circle key={p.year} cx={tx(p.year)} cy={ty(p.share)} r={3.5} fill={l.color} stroke="#fafbfc" strokeWidth={1.5} />
                ))}
              </g>
            ))}
            {ends.map((e) => (
              <text key={e.name} x={R + 10} y={e.y} dy="0.32em" fontSize={12} fontWeight={e.name === 'Cash' ? 800 : 600} fill={INK}>
                <tspan fill={e.color}>● </tspan>
                {e.name}
              </text>
            ))}
            {years.map((yr) => (
              <rect
                key={yr}
                x={tx(yr) - 22}
                y={T0 + 16}
                width={44}
                height={T1 - T0 - 16}
                fill="transparent"
                onPointerMove={(e) => {
                  setHoverYear(yr);
                  show(
                    e,
                    `${yr}`,
                    lines.map((l) => {
                      const p = l.points.find((q) => q.year === yr);
                      return p ? `${l.name}: ${pct(p.share)}` : `${l.name}: no data`;
                    }),
                  );
                }}
              />
            ))}
          </svg>
        )}
      </Tip>
      <p className="text-[11px] leading-snug" style={{ opacity: 0.85 }}>
        Source: Federal Reserve Bank of Atlanta diary survey, October 2025. A separate survey from the FDIC data, so the filters do not apply. Details in About the data.
      </p>
    </div>
  );
}
