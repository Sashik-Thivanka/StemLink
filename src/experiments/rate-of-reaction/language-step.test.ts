import { describe, expect, it } from 'vitest';
import type { ProgressState } from '../../core/progress';
import { goToStep } from './lesson-state';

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

describe('language navigation', () => {
  it('does not overwrite lastStep when language chip is tapped on the language screen', () => {
    const onLanguage = goToStep(base(), 'language');
    expect(onLanguage.rateOfReaction.lastStep).toBe('open');
    const chipAgain = goToStep(onLanguage, 'language');
    expect(chipAgain.rateOfReaction.lastStep).not.toBe('language');
  });
});