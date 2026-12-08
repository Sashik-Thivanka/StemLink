import { describe, expect, it } from 'vitest';
import type { ProgressState } from '../../core/progress';
import {
  addSetupItem,
  advanceLesson,
  hydrationLabel,
  openFactor,
  setupComplete,
  stepFraction,
} from './lesson-state';

function base(): ProgressState {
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
      tableRows: 0,
      checkAnswers: 0,
      simLevel: 0.5,
      simCatalystOn: false,
      activeConditionId: null,
      observationsByFactor: {},
    },
    metalReactivity: { opened: false },
  };
}

describe('stepFraction', () => {
  it('counts intro steps as 1 of 3 on open', () => {
    expect(stepFraction('open', null, false)).toEqual({ current: 1, total: 3, label: '1 of 3' });
  });

  it('factor-hub is not counted as a fourth intro step (4 of 3)', () => {
    expect(stepFraction('factor-hub', null, false)).toEqual({ current: 0, total: 4, label: '0 of 4' });
  });
});

describe('advanceLesson intro', () => {
  it('moves open to definition', () => {
    const next = advanceLesson(base());
    expect(next.rateOfReaction.lessonStep).toBe('definition');
  });
});

describe('openFactor', () => {
  it('starts at safety when safety not acked', () => {
    const next = openFactor(base(), 'SA');
    expect(next.rateOfReaction.lessonStep).toBe('safety');
    expect(next.rateOfReaction.factorStatus.SA).toBe('in_progress');
  });
});

describe('setupComplete', () => {
  it('requires all SA rows', () => {
    let state = openFactor(base(), 'SA');
    state = { ...state, rateOfReaction: { ...state.rateOfReaction, lessonStep: 'setup' } };
    expect(setupComplete(state)).toBe(false);
    state = addSetupItem(state, 'solid');
    state = addSetupItem(state, 'acid');
    state = addSetupItem(state, 'timer');
    expect(setupComplete(state)).toBe(true);
  });
});

describe('hydrationLabel', () => {
  it('maps index to state names', () => {
    expect(hydrationLabel(0)).toBe('dehydrated');
    expect(hydrationLabel(3)).toBe('hydrated');
  });
});