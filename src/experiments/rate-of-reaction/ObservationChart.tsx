import { Fragment } from 'preact';
import { t } from '../../core/i18n';
import type { ObservationRow } from '../../core/progress';

export function ObservationChart({
  rows,
  title = 'Illustrative time chart',
}: {
  rows: ObservationRow[];
  title?: string;
}) {
  if (rows.length === 0) return null;
  const maxTime = Math.max(...rows.map((r) => r.timeSec), 1);
  const summary = rows.map((r) => `${r.conditionLabel}: ${r.timeDisplay}`).join('; ');
  const patterns = ['', '4 2', '2 2'];
  const colors = ['#5B4FC4', '#9A3412', '#3F6212', '#5B21B6'];

  return (
    <>
      <svg
        class="graph-bars"
        viewBox="0 0 320 200"
        role="img"
        aria-label={`${title}. ${summary}`}
      >
        <title>{title}</title>
        {rows.map((row, i) => {
          const h = (row.timeSec / maxTime) * 100;
          const x = 32 + i * (240 / Math.max(rows.length, 1));
          const y = 140 - h;
          const fill = colors[i % colors.length] ?? '#5B4FC4';
          return (
            <g key={row.conditionId}>
              <rect
                x={x}
                y={y}
                width={40}
                height={h}
                fill={fill}
                stroke="#1C1B20"
                stroke-width="1"
                stroke-dasharray={patterns[i % patterns.length]}
              />
              <text x={x + 20} y={158} text-anchor="middle" font-size="9" fill="#1C1B20">
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <dl class="graph-data-list">
        {rows.map((row) => (
          <Fragment key={row.conditionId}>
            <dt>{row.conditionLabel}</dt>
            <dd>
              {t('ror.time')} {row.timeDisplay} · reading {row.reading} (TBD_TEACHER_MEASURE)
            </dd>
          </Fragment>
        ))}
      </dl>
    </>
  );
}