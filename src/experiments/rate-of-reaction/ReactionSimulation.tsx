import { useEffect, useRef, useState } from 'preact/hooks';
import { t } from '../../core/i18n';
import { prefersReducedMotion } from '../../core/settings';
import { ReactionBenchSvg } from './LabAsset';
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
    if (!running) return;
    doneRef.current = false;
    startRef.current = null;
    setElapsed(0);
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
      : `rgba(76, 201, 196, ${0.2 + snap.progress * 0.35})`;

  return (
    <div class="reaction-sim" aria-live="polite">
      <ReactionBenchSvg
        className="reaction-sim__svg"
        anim={{
          liquidFill: fill,
          liquidHeight: snap.progress,
          bubbleOpacity: 0.35 + bubbles,
          bubbleDots: measureKind === 'gas' ? bubbleDots(bubbles) : [],
          gasProgress: snap.progress,
          timerLabel: formatStopwatch(snap.elapsedSec),
          showGasJar: measureKind === 'gas',
        }}
      />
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
  const stops = ['#F6F2FA', '#DDF2F1', '#9FDEDB', '#4CC9C4'];
  const idx = Math.min(stops.length - 1, Math.floor(progress * stops.length));
  return stops[idx] ?? '#DDF2F1';
}