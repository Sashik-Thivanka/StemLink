import { render } from 'preact';
import { afterEach, describe, expect, it } from 'vitest';
import axe from 'axe-core';
import { App } from './app';
import type { ProgressState } from './core/progress';
import { saveProgress } from './core/progress';
import { setLocale } from './core/settings';
import { FACTOR_STEPS, INTRO_STEPS, type FactorStepId, type IntroStepId, type LessonStepId } from './experiments/rate-of-reaction/lesson-types';
import { RATE_OF_REACTION } from './route';

const STORAGE_KEY = 'stemlink.progress.v1';

function baseProgress(): ProgressState {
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

function progressForLessonStep(step: LessonStepId): ProgressState {
  const p = baseProgress();
  const r = { ...p.rateOfReaction };

  if ((INTRO_STEPS as readonly string[]).includes(step)) {
    r.lessonStep = step;
    r.introStep = INTRO_STEPS.indexOf(step as IntroStepId);
    if (step === 'factor-hub') r.introDone = true;
    return { ...p, rateOfReaction: r };
  }

  if (step === 'language' || step === 'step-list') {
    r.introDone = true;
    r.currentFactor = 'SA';
    r.factorStatus = { ...r.factorStatus, SA: 'in_progress' };
    r.lessonStep = step;
    r.safetyAcked = true;
    return { ...p, rateOfReaction: r };
  }

  const factorStep = step as FactorStepId;
  r.introDone = true;
  r.currentFactor = 'SA';
  r.factorStatus = { ...r.factorStatus, SA: 'in_progress' };
  r.lessonStep = factorStep;
  r.safetyAcked = factorStep !== 'safety';
  if (factorStep === 'setup' || factorStep === 'variable' || factorStep === 'run') {
    r.setupItems = { solid: true, acid: true, timer: true };
  }
  if (factorStep === 'variable' || factorStep === 'run' || factorStep === 'record') {
    r.selectedVariable = 'TBD_TEACHER_PAIRINGS · A';
    r.activeConditionId = 'sa-1';
    r.simLevel = 0.2;
  }
  return { ...p, rateOfReaction: r };
}

const LESSON_STEPS: LessonStepId[] = [
  ...INTRO_STEPS.filter((s) => s !== 'factor-hub'),
  'factor-hub',
  ...FACTOR_STEPS,
  'language',
  'step-list',
];

function seriousViolations(results: axe.AxeResults) {
  return results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
}

describe('accessibility · lesson steps (axe)', () => {
  afterEach(() => {
    localStorage.removeItem(STORAGE_KEY);
    setLocale('en');
  });

  it.each(LESSON_STEPS)('step %s has no serious axe violations', async (step) => {
    saveProgress(progressForLessonStep(step));
    const root = document.createElement('div');
    document.body.appendChild(root);
    location.hash = `#${RATE_OF_REACTION}`;
    render(<App />, root);
    await new Promise((r) => setTimeout(r, 50));
    const results = await axe.run(root);
    const serious = seriousViolations(results);
    expect(serious, serious.map((v) => `${v.id}: ${v.help}`).join('; ')).toEqual([]);
    root.remove();
  });
});

describe('accessibility · home and locales (axe)', () => {
  afterEach(() => {
    localStorage.removeItem(STORAGE_KEY);
    setLocale('en');
  });

  it.each(['en', 'si', 'ta'] as const)('home in locale %s has no serious axe violations', async (locale) => {
    setLocale(locale);
    saveProgress(baseProgress());
    const root = document.createElement('div');
    document.body.appendChild(root);
    location.hash = '#/';
    render(<App />, root);
    const results = await axe.run(root);
    expect(seriousViolations(results)).toEqual([]);
    root.remove();
  });
});