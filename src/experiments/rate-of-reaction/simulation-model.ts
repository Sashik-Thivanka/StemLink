import type { FactorCode } from './lesson-types';

/** Illustrative only — not signed chemistry. Values labelled TBD_TEACHER in UI. */
export const ILLUSTRATIVE_NOTE =
  'Illustrative trend until teacher review (TBD_TEACHER_TIMES).';

export type MeasureKind = 'gas' | 'colour';

export type SimulationConfig = {
  factor: FactorCode;
  /** 0 (slow) … 1 (fast) — maps from student control */
  level: number;
  catalystOn: boolean;
};

export type SimulationSnapshot = {
  elapsedSec: number;
  reading: number;
  readingLabel: string;
  unit: string;
  progress: number;
  complete: boolean;
};

const ENDPOINT_READING = 100;

export function measureKindForFactor(factor: FactorCode): MeasureKind {
  return factor === 'TEMP' || factor === 'CONC' ? 'colour' : 'gas';
}

/** Generic relative rate — not fitted to textbook data. */
export function illustrativeRate(config: SimulationConfig): number {
  const { factor, level, catalystOn } = config;
  switch (factor) {
    case 'SA':
      return 0.45 + level * 1.35;
    case 'TEMP':
      return 0.4 + level * 1.5;
    case 'CONC':
      return 0.35 + level * 1.25;
    case 'CAT':
      return catalystOn ? 2.1 : 0.65;
    default:
      return 1;
  }
}

/** Seconds until endpoint at rate=1 (illustrative). */
const BASE_ENDPOINT_SEC = 28;

export function endpointSeconds(config: SimulationConfig): number {
  const rate = illustrativeRate(config);
  return Math.max(6, BASE_ENDPOINT_SEC / rate);
}

export function snapshotAt(config: SimulationConfig, elapsedSec: number): SimulationSnapshot {
  const end = endpointSeconds(config);
  const progress = Math.min(1, elapsedSec / end);
  const kind = measureKindForFactor(config.factor);
  const reading = Math.round(progress * ENDPOINT_READING);
  const unit = kind === 'gas' ? 'TBD_TEACHER_MEASURE (cm³)' : 'TBD_TEACHER_MEASURE';
  const readingLabel =
    kind === 'gas'
      ? `Gas: ${reading} · ${unit}`
      : `Turbidity index: ${reading} · TBD_TEACHER_COLOURS`;
  return {
    elapsedSec,
    reading,
    readingLabel,
    unit,
    progress,
    complete: progress >= 1,
  };
}

export type ConditionPreset = {
  id: string;
  label: string;
  level: number;
  catalystOn: boolean;
};

export function presetsForFactor(factor: FactorCode): ConditionPreset[] {
  switch (factor) {
    case 'SA':
      return [
        { id: 'sa-1', label: 'TBD_TEACHER_PAIRINGS · lumps', level: 0.2, catalystOn: false },
        { id: 'sa-2', label: 'TBD_TEACHER_PAIRINGS · powder', level: 0.85, catalystOn: false },
        { id: 'sa-3', label: 'TBD_TEACHER_PAIRINGS · form 3', level: 0.55, catalystOn: false },
      ];
    case 'TEMP':
      return [
        { id: 't-1', label: 'TBD_TEACHER_TEMPS · 20 °C', level: 0.15, catalystOn: false },
        { id: 't-2', label: 'TBD_TEACHER_TEMPS · 30 °C', level: 0.5, catalystOn: false },
        { id: 't-3', label: 'TBD_TEACHER_TEMPS · 40 °C', level: 0.9, catalystOn: false },
      ];
    case 'CONC':
      return [
        { id: 'c-1', label: 'TBD_TEACHER_CONC · low', level: 0.25, catalystOn: false },
        { id: 'c-2', label: 'TBD_TEACHER_CONC · medium', level: 0.55, catalystOn: false },
        { id: 'c-3', label: 'TBD_TEACHER_CONC · high', level: 0.9, catalystOn: false },
      ];
    case 'CAT':
      return [
        { id: 'cat-1', label: 'TBD_TEACHER_CAT · without', level: 0.3, catalystOn: false },
        { id: 'cat-2', label: 'TBD_TEACHER_CAT · with MnO₂', level: 0.75, catalystOn: true },
      ];
    default:
      return [];
  }
}

export function formatStopwatch(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const t = Math.floor((seconds % 1) * 10);
  return `${m}:${String(s).padStart(2, '0')}.${t}`;
}

export function bubbleIntensity(config: SimulationConfig, progress: number): number {
  if (progress >= 1) return 0;
  return Math.min(1, illustrativeRate(config) * 0.35 * (1 - progress * 0.3));
}