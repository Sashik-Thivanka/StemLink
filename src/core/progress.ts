import { signal } from '@preact/signals';
import type { FactorCode } from '../experiments/rate-of-reaction/lesson-types';

const STORAGE_KEY = 'stemlink.progress.v1';

export type PracticalId = 'rate-of-reaction' | 'metal-reactivity' | 'gas-preparation';

export type FactorStatus = 'not_started' | 'in_progress' | 'done';

export type ObservationRow = {
  conditionId: string;
  conditionLabel: string;
  timeSec: number;
  reading: number;
  timeDisplay: string;
};

export type ProgressState = {
  rateOfReaction: {
    introDone: boolean;
    introStep: number;
    currentFactor: FactorCode | null;
    factorStatus: Record<FactorCode, FactorStatus>;
    lessonStep: string;
    totalFactorSteps: number;
    completedFactorSteps: number;
    safetyAcked: boolean;
    setupItems: Record<string, boolean>;
    hydrationState: number;
    selectedVariable: string | null;
    /** Illustrative control 0–1 for current run */
    simLevel: number;
    simCatalystOn: boolean;
    activeConditionId: string | null;
    observationsByFactor: Partial<Record<FactorCode, ObservationRow[]>>;
    tableRows: number;
    checkAnswers: number;
    lastStep?: string;
  };
  metalReactivity: { opened: boolean };
};

function defaultProgress(): ProgressState {
  return {
    rateOfReaction: {
      introDone: false,
      introStep: 0,
      currentFactor: null,
      factorStatus: { SA: 'not_started', TEMP: 'not_started', CONC: 'not_started', CAT: 'not_started' },
      lessonStep: 'open',
      totalFactorSteps: 7,
      completedFactorSteps: 0,
      safetyAcked: false,
      setupItems: {},
      hydrationState: 0,
      selectedVariable: null,
      simLevel: 0.5,
      simCatalystOn: false,
      activeConditionId: null,
      observationsByFactor: {},
      tableRows: 0,
      checkAnswers: 0,
    },
    metalReactivity: { opened: false },
  };
}

function readProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...defaultProgress(),
      ...parsed,
      rateOfReaction: { ...defaultProgress().rateOfReaction, ...parsed.rateOfReaction },
    };
  } catch {
    return defaultProgress();
  }
}

export const progress = signal<ProgressState>(
  typeof localStorage !== 'undefined' ? readProgress() : defaultProgress(),
);

export function saveProgress(next: ProgressState): void {
  progress.value = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function rorProgress(): ProgressState['rateOfReaction'] {
  return progress.value.rateOfReaction;
}

export function practicalPercent(id: PracticalId): number {
  if (id === 'rate-of-reaction') {
    const r = rorProgress();
    const intro = r.introDone ? 3 : r.introStep;
    const factorPart = Object.values(r.factorStatus).filter((s) => s === 'done').length * 7;
    const current = r.completedFactorSteps;
    const total = 3 + 4 * 7;
    return Math.min(100, Math.round(((intro + factorPart + current) / total) * 100));
  }
  if (id === 'metal-reactivity' && progress.value.metalReactivity.opened) return 5;
  return 0;
}

export function homeContinueLabel(): { title: string; subtitle: string } {
  const r = rorProgress();
  if (!r.introDone) {
    return { title: 'Rate of reaction', subtitle: `Intro · ${Math.min(r.introStep + 1, 3)} of 3` };
  }
  const factor = r.currentFactor ?? 'SA';
  return {
    title: 'Rate of reaction',
    subtitle: `${factor} · ${r.completedFactorSteps || 1} of ${r.totalFactorSteps}`,
  };
}