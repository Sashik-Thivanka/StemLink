export type FactorCode = 'SA' | 'TEMP' | 'CONC' | 'CAT';

export type IntroStepId = 'open' | 'definition' | 'examples' | 'factor-hub';

export type FactorStepId =
  | 'safety'
  | 'aim'
  | 'hydration'
  | 'setup'
  | 'variable'
  | 'run'
  | 'record'
  | 'graph'
  | 'conclusion'
  | 'check'
  | 'complete';

export type LessonStepId = IntroStepId | FactorStepId | 'language' | 'step-list';

export const INTRO_STEPS: IntroStepId[] = ['open', 'definition', 'examples', 'factor-hub'];

export const FACTOR_STEPS: FactorStepId[] = [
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

export type SetupItemId = 'solid' | 'acid' | 'timer' | 'thermometer' | 'solutions' | 'catalyst';

export const HYDRATION_STATES = ['dehydrated', 'adding-water', 'hydrating', 'hydrated'] as const;
export type HydrationState = (typeof HYDRATION_STATES)[number];