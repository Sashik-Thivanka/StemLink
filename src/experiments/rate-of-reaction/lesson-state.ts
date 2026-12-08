import type { ObservationRow, ProgressState } from '../../core/progress';
import { presetsForFactor } from './simulation-model';
import { saveProgress } from '../../core/progress';
import {
  FACTOR_STEPS,
  INTRO_STEPS,
  type FactorCode,
  type FactorStepId,
  type HydrationState,
  type IntroStepId,
  type LessonStepId,
  HYDRATION_STATES,
} from './lesson-types';
import { allRequiredAdded, applyAdded, rowsForFactor } from './drag-dispense';
import type { SetupItemId } from './lesson-types';

export function introIndex(step: IntroStepId): number {
  return INTRO_STEPS.indexOf(step);
}

export function factorStageIndex(step: FactorStepId): number {
  const order: FactorStepId[] = [
    'safety',
    'aim',
    'hydration',
    'setup',
    'variable',
    'run',
    'record',
    'graph',
    'conclusion',
    'check',
    'complete',
  ];
  const idx = order.indexOf(step);
  if (idx < 0) return 0;
  if (step === 'safety') return 1;
  if (step === 'aim') return 2;
  if (step === 'hydration') return 3;
  if (step === 'setup') return 3;
  if (step === 'variable' || step === 'run' || step === 'record') return 4;
  if (step === 'graph') return 5;
  if (step === 'conclusion') return 6;
  if (step === 'check' || step === 'complete') return 7;
  return idx;
}

export function stepFraction(
  step: LessonStepId,
  factor: FactorCode | null,
  safetyAcked: boolean,
): { current: number; total: number; label: string } {
  if (step === 'factor-hub') return { current: 0, total: 4, label: '0 of 4' };
  if (step === 'open' || step === 'definition' || step === 'examples') {
    const i = introIndex(step as IntroStepId) + 1;
    return { current: i, total: 3, label: `${i} of 3` };
  }
  if (!factor) return { current: 1, total: 7, label: '1 of 7' };
  const stage = factorStageIndex(step as FactorStepId);
  if (step === 'safety' && safetyAcked) {
    return { current: 2, total: 7, label: '2 of 7' };
  }
  return { current: Math.min(stage, 7), total: 7, label: `${Math.min(stage, 7)} of 7` };
}

export function nextIntroStep(current: IntroStepId): IntroStepId | 'factor-hub' {
  const i = introIndex(current);
  if (i < INTRO_STEPS.length - 1) return INTRO_STEPS[i + 1]!;
  return 'factor-hub';
}

export function prevIntroStep(current: IntroStepId): IntroStepId | null {
  const i = introIndex(current);
  return i > 0 ? INTRO_STEPS[i - 1]! : null;
}

export function nextFactorStep(
  current: FactorStepId,
  safetyAcked: boolean,
  factor: FactorCode,
): FactorStepId | null {
  const skipSafety = safetyAcked && current === 'safety';
  const order = safetyAcked
    ? FACTOR_STEPS.filter((s) => s !== 'safety')
    : [...FACTOR_STEPS];
  const idx = order.indexOf(current);
  if (idx < 0 || idx >= order.length - 1) return null;
  let next = order[idx + 1]!;
  if (factor !== 'SA' && next === 'hydration') {
    next = order[idx + 2] ?? 'setup';
  }
  if (skipSafety) return order[1] ?? 'aim';
  return next;
}

export function prevFactorStep(
  current: FactorStepId,
  safetyAcked: boolean,
  factor: FactorCode,
): FactorStepId | null {
  const order = safetyAcked
    ? FACTOR_STEPS.filter((s) => s !== 'safety')
    : [...FACTOR_STEPS];
  let idx = order.indexOf(current);
  if (idx <= 0) return safetyAcked ? null : 'safety';
  let prev = order[idx - 1]!;
  if (factor !== 'SA' && prev === 'hydration') prev = order[idx - 2] ?? 'aim';
  return prev;
}

export function openFactor(state: ProgressState, factor: FactorCode): ProgressState {
  const next = {
    ...state,
    rateOfReaction: {
      ...state.rateOfReaction,
      currentFactor: factor,
      factorStatus: {
        ...state.rateOfReaction.factorStatus,
        [factor]:
          state.rateOfReaction.factorStatus[factor] === 'not_started'
            ? 'in_progress'
            : state.rateOfReaction.factorStatus[factor],
      },
      lessonStep: state.rateOfReaction.safetyAcked ? 'aim' : 'safety',
      setupItems: {},
      hydrationState: 0,
      selectedVariable: null,
      completedFactorSteps: state.rateOfReaction.safetyAcked ? 2 : 1,
    },
  };
  return next;
}

export function advanceLesson(state: ProgressState): ProgressState {
  const r = state.rateOfReaction;
  const step = r.lessonStep as LessonStepId;

  if (INTRO_STEPS.includes(step as IntroStepId)) {
    const nextStep = nextIntroStep(step as IntroStepId);
    const introStep = nextStep === 'factor-hub' ? 3 : introIndex(nextStep as IntroStepId);
    return {
      ...state,
      rateOfReaction: {
        ...r,
        lessonStep: nextStep,
        introStep,
        introDone: nextStep === 'factor-hub',
      },
    };
  }

  if (step === 'factor-hub' || !r.currentFactor) return state;

  const n = nextFactorStep(step as FactorStepId, r.safetyAcked, r.currentFactor);
  if (!n) return state;
  const completed = Math.max(r.completedFactorSteps, factorStageIndex(n));
  let patch = { ...r, lessonStep: n, completedFactorSteps: completed };
  if (n === 'complete') {
    patch = {
      ...patch,
      factorStatus: { ...r.factorStatus, [r.currentFactor]: 'done' },
    };
  }
  if (step === 'safety') patch = { ...patch, safetyAcked: true };
  return { ...state, rateOfReaction: patch };
}

export function retreatLesson(state: ProgressState): ProgressState {
  const r = state.rateOfReaction;
  const step = r.lessonStep as LessonStepId;

  if (step === 'language' || step === 'step-list') {
    return { ...state, rateOfReaction: { ...r, lessonStep: r.lastStep ?? 'open' } };
  }

  if (INTRO_STEPS.includes(step as IntroStepId)) {
    const prev = prevIntroStep(step as IntroStepId);
    if (!prev) return state;
    return {
      ...state,
      rateOfReaction: { ...r, lessonStep: prev, introStep: introIndex(prev) },
    };
  }

  if (step === 'factor-hub') {
    return { ...state, rateOfReaction: { ...r, lessonStep: 'examples' } };
  }

  if (!r.currentFactor) return state;
  const prev = prevFactorStep(step as FactorStepId, r.safetyAcked, r.currentFactor);
  if (!prev) {
    return { ...state, rateOfReaction: { ...r, lessonStep: 'factor-hub', currentFactor: null } };
  }
  return { ...state, rateOfReaction: { ...r, lessonStep: prev } };
}

export function addSetupItem(state: ProgressState, id: SetupItemId): ProgressState {
  const r = state.rateOfReaction;
  const setupItems = { ...r.setupItems, [id]: true };
  return { ...state, rateOfReaction: { ...r, setupItems } };
}

export function setupComplete(state: ProgressState): boolean {
  const factor = state.rateOfReaction.currentFactor ?? 'SA';
  const rows = applyAdded(rowsForFactor(factor), state.rateOfReaction.setupItems);
  return allRequiredAdded(rows);
}

export function advanceHydration(state: ProgressState): ProgressState {
  const next = Math.min(state.rateOfReaction.hydrationState + 1, HYDRATION_STATES.length - 1);
  return { ...state, rateOfReaction: { ...state.rateOfReaction, hydrationState: next } };
}

export function hydrationLabel(index: number): HydrationState {
  return HYDRATION_STATES[Math.max(0, Math.min(index, HYDRATION_STATES.length - 1))]!;
}

export function goToStep(state: ProgressState, step: LessonStepId): ProgressState {
  const current = state.rateOfReaction.lessonStep;
  if (current === step) return state;
  return {
    ...state,
    rateOfReaction: {
      ...state.rateOfReaction,
      lessonStep: step,
      lastStep: current,
    },
  };
}

export function returnStepAfterLanguage(state: ProgressState): LessonStepId {
  const last = state.rateOfReaction.lastStep;
  if (last && last !== 'language') return last as LessonStepId;
  return 'open';
}

export function persist(state: ProgressState): void {
  saveProgress(state);
}

export function observationsForFactor(state: ProgressState): ObservationRow[] {
  const f = state.rateOfReaction.currentFactor;
  if (!f) return [];
  return state.rateOfReaction.observationsByFactor[f] ?? [];
}

export function pendingPresets(state: ProgressState): number {
  const f = state.rateOfReaction.currentFactor;
  if (!f) return 0;
  const done = new Set(observationsForFactor(state).map((o) => o.conditionId));
  return presetsForFactor(f).filter((p) => !done.has(p.id)).length;
}

export function recordObservation(state: ProgressState, row: ObservationRow): ProgressState {
  const f = state.rateOfReaction.currentFactor;
  if (!f) return state;
  const prev = state.rateOfReaction.observationsByFactor[f] ?? [];
  const without = prev.filter((r) => r.conditionId !== row.conditionId);
  const nextList = [...without, row];
  return {
    ...state,
    rateOfReaction: {
      ...state.rateOfReaction,
      observationsByFactor: {
        ...state.rateOfReaction.observationsByFactor,
        [f]: nextList,
      },
      tableRows: nextList.length,
    },
  };
}