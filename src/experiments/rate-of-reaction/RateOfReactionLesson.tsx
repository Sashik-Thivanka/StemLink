import { useEffect, useState } from 'preact/hooks';
import { t, localeLabel, setLocale } from '../../core/i18n';
import type { Locale } from '../../core/i18n/catalog';
import { progress, saveProgress, type ProgressState } from '../../core/progress';
import { prefersReducedMotion } from '../../core/settings';
import { HOME, navigate } from '../../route';
import { IconBack, IconCheck, IconPlay } from '../../ui/icons';
import { Button, Card, Chip, IconButton, LiveRegion } from '../../ui/primitives';
import { applyAdded, firstMissing, rowsForFactor, rowAccessibleName } from './drag-dispense';
import { LabAsset } from './LabAsset';
import {
  addSetupItem,
  advanceHydration,
  advanceLesson,
  hydrationLabel,
  openFactor,
  retreatLesson,
  setupComplete,
  stepFraction,
  goToStep,
} from './lesson-state';
import type { FactorCode, LessonStepId } from './lesson-types';
import type { SetupItemId } from './lesson-types';

export function RateOfReactionLesson() {
  const [live, setLive] = useState('');
  const r = progress.value.rateOfReaction;
  const step = r.lessonStep as LessonStepId;
  const fraction = stepFraction(step, r.currentFactor, r.safetyAcked);

  const patch = (next: ProgressState) => {
    saveProgress(next);
  };

  const onContinue = () => patch(advanceLesson(progress.value));
  const onBack = () => {
    if (step === 'open') {
      navigate(HOME);
      return;
    }
    patch(retreatLesson(progress.value));
  };

  return (
    <div class="lesson">
      <LiveRegion message={live} />
      <header class="lesson-bar">
        <IconButton label={t('ror.back')} onClick={onBack}>
          <IconBack />
        </IconButton>
        {step !== 'factor-hub' && step !== 'language' && step !== 'step-list' ? (
          <button type="button" class="lesson-step-chip" onClick={() => patch(goToStep(progress.value, 'step-list'))}>
            {fraction.label}
          </button>
        ) : (
          <span class="lesson-step-chip lesson-step-chip--static">{fraction.label}</span>
        )}
        <Chip
          selected={false}
          class="lesson-lang-chip"
          onClick={() => patch(goToStep(progress.value, 'language'))}
        >
          {localeLabel()}
        </Chip>
        <div class="lesson-progress-track" aria-hidden="true">
          <div
            class="lesson-progress-indicator"
            style={{ width: `${(fraction.current / fraction.total) * 100}%` }}
          />
        </div>
      </header>

      {renderStep(step, { onContinue, patch, setLive })}
    </div>
  );
}

type StepHandlers = {
  onContinue: () => void;
  patch: (s: ProgressState) => void;
  setLive: (m: string) => void;
};

function renderStep(step: LessonStepId, h: StepHandlers) {
  switch (step) {
    case 'open':
      return <OpenStep onContinue={h.onContinue} />;
    case 'definition':
      return <DefinitionStep onContinue={h.onContinue} />;
    case 'examples':
      return <ExamplesStep onContinue={h.onContinue} />;
    case 'factor-hub':
      return <FactorHub patch={h.patch} />;
    case 'safety':
      return <SafetyStep onContinue={h.onContinue} />;
    case 'aim':
      return <AimStep onContinue={h.onContinue} />;
    case 'hydration':
      return <HydrationStep patch={h.patch} onContinue={h.onContinue} />;
    case 'setup':
      return <SetupStep patch={h.patch} setLive={h.setLive} onContinue={h.onContinue} />;
    case 'variable':
      return <VariableStep patch={h.patch} onContinue={h.onContinue} />;
    case 'run':
      return <RunStep setLive={h.setLive} onContinue={h.onContinue} />;
    case 'record':
      return <RecordStep onContinue={h.onContinue} />;
    case 'graph':
      return <GraphStep onContinue={h.onContinue} />;
    case 'conclusion':
      return <ConclusionStep onContinue={h.onContinue} />;
    case 'check':
      return <CheckStep setLive={h.setLive} onContinue={h.onContinue} />;
    case 'complete':
      return <CompleteStep patch={h.patch} />;
    case 'language':
      return <LanguageStep patch={h.patch} />;
    case 'step-list':
      return <StepList patch={h.patch} />;
    default:
      return <OpenStep onContinue={h.onContinue} />;
  }
}

function OpenStep({ onContinue }: { onContinue: () => void }) {
  return (
    <section class="lesson-panel">
      <p class="label-large token-slot">{t('ror.cl')}</p>
      <h1 class="title-large">{t('ror.title')}</h1>
      <p class="body-large">{t('ror.intro.factorsHint')}</p>
      <Card class="sim-note">{t('ror.sim_note')}</Card>
      <LabAsset equipmentId="conical-flask" class="lesson-art" />
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.continue')}
      </Button>
    </section>
  );
}

function DefinitionStep({ onContinue }: { onContinue: () => void }) {
  const [tried, setTried] = useState(false);
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.defn.prompt')}</h1>
      <label class="field-label">
        {t('ror.your_sentence')}
        <textarea class="m3-field" rows={3} onInput={() => setTried(true)} />
      </label>
      {tried && <p class="token-slot body-medium">{t('ror.defn.reveal')}</p>}
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.continue')}
      </Button>
    </section>
  );
}

function ExamplesStep({ onContinue }: { onContinue: () => void }) {
  const [tried, setTried] = useState(false);
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.examples.prompt')}</h1>
      <label class="field-label">
        {t('ror.fast')}
        <input class="m3-field" type="text" onInput={() => setTried(true)} />
      </label>
      <label class="field-label">
        {t('ror.slow')}
        <input class="m3-field" type="text" onInput={() => setTried(true)} />
      </label>
      {tried && <p class="token-slot body-medium">{t('ror.examples.reveal')}</p>}
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.continue')}
      </Button>
    </section>
  );
}

function FactorHub({ patch }: { patch: (s: ProgressState) => void }) {
  const factors: FactorCode[] = ['SA', 'TEMP', 'CONC', 'CAT'];
  const status = progress.value.rateOfReaction.factorStatus;
  const keyMap: Record<FactorCode, 'ror.factor.sa' | 'ror.factor.temp' | 'ror.factor.conc' | 'ror.factor.cat'> = {
    SA: 'ror.factor.sa',
    TEMP: 'ror.factor.temp',
    CONC: 'ror.factor.conc',
    CAT: 'ror.factor.cat',
  };
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.hub.title')}</h1>
      <ul class="factor-list">
        {factors.map((f) => {
          const st = status[f];
          const statusLabel =
            st === 'done' ? t('ror.done') : st === 'in_progress' ? t('ror.in_progress') : t('ror.not_started');
          return (
            <li key={f}>
              <button
                type="button"
                class="factor-card"
                onClick={() => patch(openFactor(progress.value, f))}
              >
                <span class="title-medium">{t(keyMap[f])}</span>
                <span class="body-medium">{statusLabel}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        class="outline-row"
        onClick={() => patch({ ...progress.value, rateOfReaction: { ...progress.value.rateOfReaction, lessonStep: 'safety', currentFactor: null } })}
      >
        {t('ror.beforeYouStart')}
      </button>
    </section>
  );
}

function SafetyStep({ onContinue }: { onContinue: () => void }) {
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.safety')}</h1>
      <Card class="token-slot">TBD_TEACHER_SAFETY</Card>
      <p class="body-medium">{t('ror.sim_note')}</p>
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.safety.ack')}
      </Button>
    </section>
  );
}

function AimStep({ onContinue }: { onContinue: () => void }) {
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.aim')}</h1>
      <Card class="token-slot">TBD_TEACHER</Card>
      <ul class="locked-list">
        {['TBD_TEACHER_AMOUNTS', 'TBD_TEACHER_CONTROLS', 'TBD_TEACHER_TEMPS'].map((row) => (
          <li key={row}>
            <span>{row}</span>
            <span class="locked-tag">{t('ror.fixed')}</span>
          </li>
        ))}
      </ul>
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.setup')}
      </Button>
    </section>
  );
}

function HydrationStep({ patch, onContinue }: { patch: (s: ProgressState) => void; onContinue: () => void }) {
  const idx = progress.value.rateOfReaction.hydrationState;
  const state = hydrationLabel(idx);
  const reduced = prefersReducedMotion();
  useEffect(() => {
    if (reduced || idx >= 3) return;
    const id = window.setTimeout(() => patch(advanceHydration(progress.value)), 900);
    return () => clearTimeout(id);
  }, [idx, reduced, patch]);

  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.hydration.title')}</h1>
      <p class="body-large">{t('ror.hydration.hint')}</p>
      <p class="body-medium" aria-live="polite">
        State: {state}
      </p>
      <LabAsset equipmentId="copper-hydration" hydrationState={state} class="lesson-art hydration-demo" />
      <div class="hydration-controls">
        {(['dehydrated', 'adding-water', 'hydrating', 'hydrated'] as const).map((s, i) => (
          <Button
            key={s}
            variant={hydrationLabel(idx) === s ? 'tonal' : 'outlined'}
            onClick={() =>
              patch({
                ...progress.value,
                rateOfReaction: { ...progress.value.rateOfReaction, hydrationState: i },
              })
            }
          >
            {s}
          </Button>
        ))}
      </div>
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.hydration.next')}
      </Button>
    </section>
  );
}

function SetupStep({
  patch,
  setLive,
  onContinue,
}: {
  patch: (s: ProgressState) => void;
  setLive: (m: string) => void;
  onContinue: () => void;
}) {
  const factor = progress.value.rateOfReaction.currentFactor ?? 'SA';
  const rows = applyAdded(rowsForFactor(factor), progress.value.rateOfReaction.setupItems);
  const complete = setupComplete(progress.value);
  const missing = firstMissing(rows);
  const add = (id: SetupItemId) => {
    patch(addSetupItem(progress.value, id));
    setLive(t('ror.added'));
  };

  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.setup')}</h1>
      <div
        class="bench"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const id = e.dataTransfer?.getData('text/plain') as SetupItemId;
          if (id) add(id);
        }}
      >
        <LabAsset equipmentId="beaker" class="bench-vessel" />
      </div>
      <div class="dispense-list" role="list">
        {rows.map((row) => (
          <div key={row.id} role="listitem" class="dispense-row">
            <button
              type="button"
              class={['dispense-chip', row.added ? 'dispense-chip--done' : ''].join(' ')}
              draggable={!row.added}
              onDragStart={(e) => e.dataTransfer?.setData('text/plain', row.id)}
              onClick={() => !row.added && add(row.id)}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !row.added) {
                  e.preventDefault();
                  add(row.id);
                }
              }}
              aria-label={rowAccessibleName(row, t('ror.added'), t('ror.add'))}
            >
              {row.labelToken}
              <span class="dispense-status">{row.added ? t('ror.added') : t('ror.add')}</span>
            </button>
          </div>
        ))}
      </div>
      <p class="body-medium">{t('ror.add')}</p>
      <Button
        variant="filled"
        fullWidth
        disabled={!complete}
        onClick={onContinue}
      >
        {complete ? t('ror.continue') : t('ror.setup.missing', { item: missing?.labelToken ?? '…' })}
      </Button>
    </section>
  );
}

function VariableStep({ patch, onContinue }: { patch: (s: ProgressState) => void; onContinue: () => void }) {
  const [choice, setChoice] = useState<string | null>(progress.value.rateOfReaction.selectedVariable);
  const options = ['TBD_TEACHER_PAIRINGS · 1', 'TBD_TEACHER_PAIRINGS · 2', 'TBD_TEACHER_PAIRINGS · 3'];
  return (
    <section class="lesson-panel">
      <h1 class="title-large">Choose the variable</h1>
      <div role="radiogroup" aria-label="Variable">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={choice === opt}
            class={['choice-row', choice === opt ? 'choice-row--on' : ''].join(' ')}
            onClick={() => {
              setChoice(opt);
              patch({
                ...progress.value,
                rateOfReaction: { ...progress.value.rateOfReaction, selectedVariable: opt },
              });
            }}
          >
            {opt}
          </button>
        ))}
      </div>
      <Button variant="filled" fullWidth disabled={!choice} onClick={onContinue}>
        {t('ror.start')}
      </Button>
    </section>
  );
}

function RunStep({
  setLive,
  onContinue,
}: {
  setLive: (m: string) => void;
  onContinue: () => void;
}) {
  const [running, setRunning] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    if (!running || ended) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running, ended]);
  useEffect(() => {
    if (seconds >= 3 && !ended) {
      setEnded(true);
      setRunning(false);
      setLive(t('ror.record'));
    }
  }, [seconds, ended, setLive]);

  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.running')}</h1>
      <p class="run-status">
        <IconPlay /> {t('ror.running')}
      </p>
      <p class="title-medium" aria-live="polite">
        {t('ror.time')}: 0:{String(seconds).padStart(2, '0')} · TBD_TEACHER_TIMES
      </p>
      <Card class="token-slot">TBD_TEACHER_ENDPOINT · TBD_TEACHER_COLOURS</Card>
      <LabAsset equipmentId="beaker" class="lesson-art" />
      <Button variant="filled" fullWidth disabled={!ended} onClick={onContinue}>
        {t('ror.record')}
      </Button>
    </section>
  );
}

function RecordStep({ onContinue }: { onContinue: () => void }) {
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.table')}</h1>
      <Card>
        <p class="title-medium">TBD_TEACHER_PAIRINGS · 1</p>
        <p class="body-medium">TBD_TEACHER_MEASURE · TBD_TEACHER_TIMES</p>
      </Card>
      <Card>
        <p class="body-medium">{t('ror.not_started')}</p>
      </Card>
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.graph')}
      </Button>
    </section>
  );
}

function GraphStep({ onContinue }: { onContinue: () => void }) {
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.graph')}</h1>
      <p class="token-slot">TBD_TEACHER_GRAPH</p>
      <svg class="graph-bars" role="img" aria-label="Bar chart, heights are placeholders">
        <title>Placeholder bar chart</title>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={40 + i * 80} y={80} width={48} height={80} fill="none" stroke="#5B4FC4" stroke-width="2" />
            <text x={64 + i * 80} y={175} text-anchor="middle" font-size="12">
              TBD
            </text>
          </g>
        ))}
      </svg>
      <p class="body-medium">{t('ror.graph.note')}</p>
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.conclusion')}
      </Button>
    </section>
  );
}

function ConclusionStep({ onContinue }: { onContinue: () => void }) {
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.conclusion')}</h1>
      <p class="body-large">
        From your results, how does this factor affect the rate? Give one everyday example.
      </p>
      <label class="field-label">
        {t('ror.your_answer')}
        <textarea class="m3-field" rows={4} />
      </label>
      <Button variant="filled" fullWidth onClick={onContinue}>
        {t('ror.check')}
      </Button>
    </section>
  );
}

function CheckStep({
  setLive,
  onContinue,
}: {
  setLive: (m: string) => void;
  onContinue: () => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const submit = () => {
    setLive(t('ror.saved'));
    onContinue();
  };
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.check')}</h1>
      <p class="body-large">TBD_TEACHER_ITEMS (draft question)</p>
      {['A', 'B', 'C'].map((c) => (
        <button
          key={c}
          type="button"
          class={['choice-row', picked === c ? 'choice-row--on' : ''].join(' ')}
          onClick={() => setPicked(c)}
        >
          TBD_TEACHER_ITEMS · {c}
        </button>
      ))}
      <Button variant="filled" fullWidth disabled={!picked} onClick={submit}>
        {t('ror.check.submit')}
      </Button>
    </section>
  );
}

function CompleteStep({ patch }: { patch: (s: ProgressState) => void }) {
  return (
    <section class="lesson-panel">
      <p class="complete-mark">
        <IconCheck aria-hidden="true" /> {t('ror.done')}
      </p>
      <p>{t('ror.saved')}</p>
      <p class="token-slot">{t('ror.complete.marks')}</p>
      <Button variant="outlined" fullWidth onClick={() => patch(retreatLesson(progress.value))}>
        {t('ror.run_again')}
      </Button>
      <Button
        variant="filled"
        fullWidth
        onClick={() =>
          patch({
            ...progress.value,
            rateOfReaction: { ...progress.value.rateOfReaction, lessonStep: 'factor-hub', currentFactor: null },
          })
        }
      >
        {t('ror.back_factors')}
      </Button>
    </section>
  );
}

function LanguageStep({ patch }: { patch: (s: ProgressState) => void }) {
  const locales: Locale[] = ['en', 'si', 'ta'];
  const labels: Record<Locale, string> = {
    en: t('ror.language.en'),
    si: t('ror.language.si'),
    ta: t('ror.language.ta'),
  };
  const current = progress.value.rateOfReaction.lastStep ?? 'open';
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.language.title')}</h1>
      <p class="body-medium">{t('ror.language.note')}</p>
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          class="choice-row"
          onClick={() => {
            setLocale(loc);
            patch({
              ...progress.value,
              rateOfReaction: { ...progress.value.rateOfReaction, lessonStep: current },
            });
          }}
        >
          {labels[loc]}
        </button>
      ))}
    </section>
  );
}

function StepList({ patch }: { patch: (s: ProgressState) => void }) {
  const steps = ['Safety', 'Aim', 'Setup', 'Runs', 'Graph', 'Conclusion', 'Check'];
  return (
    <section class="lesson-panel">
      <h1 class="title-large">Steps</h1>
      <ol class="step-list">
        {steps.map((name, i) => (
          <li key={name}>
            <button
              type="button"
              class="choice-row"
              disabled={i > 3}
              onClick={() => i <= 3 && patch(goToStep(progress.value, 'setup'))}
            >
              {name} {i > 3 ? t('ror.not_yet') : ''}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
