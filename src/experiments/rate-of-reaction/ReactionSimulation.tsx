import { useEffect, useRef, useState } from 'preact/hooks';
import { prefersReducedMotion } from '../../core/settings';
import { t } from '../../core/i18n';
import {
  bubbleIntensity,
  endpointSeconds,
  formatStopwatch,
  type MeasureKind,
  type SimulationConfig,
  snapshotAt,
} from './simulation-model';

type Props = {
  config: SimulationConfig;
  measureKind: MeasureKind;
  running: boolean;
  onComplete: (elapsedSec: number, reading: number) => void;
  onTick?: (elapsedSec: number, readingLabel: string) => void;
};

export function ReactionSimulation({ config, measureKind, running, onComplete, onTick }: Props) {
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef<number | null>(null);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const onTickRef = useRef(onTick);
  onCompleteRef.current = onComplete;
  onTickRef.current = onTick;
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (!running) {
      startRef.current = null;
      doneRef.current = false;
      setElapsed(0);
      return;
    }
    if (reduced) {
      const end = endpointSeconds(config);
      const snap = snapshotAt(config, end);
      setElapsed(snap.elapsedSec);
      onTickRef.current?.(snap.elapsedSec, snap.readingLabel);
      if (!doneRef.current) {
        doneRef.current = true;
        onCompleteRef.current(snap.elapsedSec, snap.reading);
      }
      return;
    }
    let frame = 0;
    const loop = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const sec = (ts - startRef.current) / 1000;
      setElapsed(sec);
      const snap = snapshotAt(config, sec);
      onTickRef.current?.(sec, snap.readingLabel);
      if (snap.complete && !doneRef.current) {
        doneRef.current = true;
        onCompleteRef.current(snap.elapsedSec, snap.reading);
        return;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [running, config, reduced]);

  const snap = snapshotAt(config, elapsed);
  const bubbles = bubbleIntensity(config, snap.progress);
  const fill =
    measureKind === 'colour'
      ? colourFill(snap.progress)
      : `rgba(91, 79, 196, ${0.12 + snap.progress * 0.2})`;

  return (
    <div class="reaction-sim" aria-live="polite">
      <svg class="reaction-sim__svg" viewBox="0 0 320 220" role="img" aria-label="Reaction apparatus animation">
        <title>2D simulation bench</title>
        <ellipse cx="120" cy="188" rx="88" ry="18" fill="#E4DFFF" />
        <rect x="24" y="16" width="272" height="8" rx="4" fill="#F0ECF6" />
        <text x="32" y="12" font-size="10" fill="#47464F" font-family="Roboto, sans-serif">
          Illustrative · TBD_TEACHER
        </text>
        <g transform="translate(48, 40)">
          <path
            d="M36 20 h48 v52 l24 72 h-96 l24-72 v-52z"
            fill="#FFFFFF"
            stroke="#1C1B20"
            stroke-width="2.5"
          />
          <path d="M44 96 h80 v32 h-80z" fill={fill} stroke="none" class="reaction-liquid" />
          {measureKind === 'gas' && (
            <g class="bubbles" style={{ opacity: String(0.35 + bubbles) }}>
              {bubbleDots(bubbles).map((b) => (
                <circle key={b.id} cx={b.x} cy={b.y} r={b.r} fill="#5B4FC4" opacity="0.55" />
              ))}
            </g>
          )}
        </g>
        {measureKind === 'gas' && (
          <g transform="translate(200, 48)">
            <rect x="0" y="0" width="56" height="120" rx="8" fill="#FFF" stroke="#787680" stroke-width="2" />
            <rect
              x="8"
              y={120 - snap.progress * 90}
              width="40"
              height={snap.progress * 90}
              fill="#FFDDB8"
              rx="4"
            />
            <text x="28" y="140" text-anchor="middle" font-size="11" fill="#1C1B20">
              Gas
            </text>
          </g>
        )}
        <g transform="translate(248, 168)">
          <rect x="0" y="0" width="48" height="36" rx="8" fill="#FFF" stroke="#1C1B20" stroke-width="1.5" />
          <text x="24" y="22" text-anchor="middle" font-size="11" fill="#5B4FC4">
            ⏱
          </text>
        </g>
      </svg>
      <div class="reaction-readouts">
        <p class="title-medium">
          {t('ror.time')}: <strong>{formatStopwatch(snap.elapsedSec)}</strong>
        </p>
        <p class="body-large">{snap.readingLabel}</p>
        <p class="run-status" aria-hidden={!running && !snap.complete}>
          {running && !snap.complete
            ? t('ror.running')
            : snap.complete
              ? t('ror.run.endpoint')
              : t('ror.run.ready')}
        </p>
      </div>
    </div>
  );
}

function bubbleDots(intensity: number): { id: number; x: number; y: number; r: number }[] {
  const n = Math.floor(4 + intensity * 10);
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    x: 62 + (i % 5) * 14 + (i % 3) * 4,
    y: 118 - (i % 7) * 8 - (intensity * 12) % 9,
    r: 2 + (i % 3),
  }));
}

function colourFill(progress: number): string {
  const stops = ['#F6F2FA', '#DDF2F1', '#9FDEDB', '#5B4FC4'];
  const idx = Math.min(stops.length - 1, Math.floor(progress * stops.length));
  return stops[idx] ?? '#F6F2FA';
}
