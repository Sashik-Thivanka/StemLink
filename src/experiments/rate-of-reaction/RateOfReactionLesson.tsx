import { useEffect, useRef, useState } from 'preact/hooks';
import { t, localeLabel, setLocale } from '../../core/i18n';
import type { Locale } from '../../core/i18n/catalog';
import { progress, saveProgress, type ObservationRow, type ProgressState } from '../../core/progress';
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
  goToStep,
  hydrationLabel,
  observationsForFactor,
  openFactor,
  pendingPresets,
  recordObservation,
  retreatLesson,
  returnStepAfterLanguage,
  setupComplete,
  stepFraction,
} from './lesson-state';
import { ObservationChart } from './ObservationChart';
import { ReactionSimulation } from './ReactionSimulation';
import {
  ILLUSTRATIVE_NOTE,
  measureKindForFactor,
  presetsForFactor,
  formatStopwatch,
  type SimulationConfig,
} from './simulation-model';
import type { FactorCode, HydrationState, LessonStepId } from './lesson-types';
import type { SetupItemId } from './lesson-types';

const HYDRATION_LABEL_KEY: Record<HydrationState, 'ror.hydration.state.dehydrated' | 'ror.hydration.state.addingWater' | 'ror.hydration.state.hydrating' | 'ror.hydration.state.hydrated'> = {
  dehydrated: 'ror.hydration.state.dehydrated',
  'adding-water': 'ror.hydration.state.addingWater',
  hydrating: 'ror.hydration.state.hydrating',
  hydrated: 'ror.hydration.state.hydrated',
};

export function RateOfReactionLesson() {
  const [live, setLive] = useState('');
  const lessonRef = useRef<HTMLDivElement>(null);
  const r = progress.value.rateOfReaction;
  const step = r.lessonStep as LessonStepId;
  const fraction = stepFraction(step, r.currentFactor, r.safetyAcked);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const heading = lessonRef.current?.querySelector('h1');
      if (!(heading instanceof HTMLElement)) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [step]);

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
    <div class="lesson" ref={lessonRef}>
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
          onClick={() => {
            if (step !== 'language') patch(goToStep(progress.value, 'language'));
          }}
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
      return <RunStep patch={h.patch} setLive={h.setLive} />;
    case 'record':
      return <RecordStep patch={h.patch} onContinue={h.onContinue} />;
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
        {t('ror.hydration.stateLive', { label: t(HYDRATION_LABEL_KEY[state]) })}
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
            {t(HYDRATION_LABEL_KEY[s])}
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
  const [benchDrop, setBenchDrop] = useState(false);
  const add = (id: SetupItemId) => {
    patch(addSetupItem(progress.value, id));
    setLive(t('ror.added'));
  };

  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.setup')}</h1>
      <div
        class={['bench', benchDrop ? 'bench--drop-active' : ''].filter(Boolean).join(' ')}
        onDragEnter={() => setBenchDrop(true)}
        onDragLeave={() => setBenchDrop(false)}
        onDragOver={(e) => {
          e.preventDefault();
          setBenchDrop(true);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setBenchDrop(false);
          const id = e.dataTransfer?.getData('text/plain') as SetupItemId;
          if (id) add(id);
        }}
      >
        {benchDrop && <p class="bench-drop-hint">{t('ror.setup.dropHint')}</p>}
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
  const factor = progress.value.rateOfReaction.currentFactor ?? 'SA';
  const presets = presetsForFactor(factor);
  const done = new Set(observationsForFactor(progress.value).map((o) => o.conditionId));
  const r = progress.value.rateOfReaction;
  const initial =
    presets.find((p) => p.id === r.activeConditionId) ??
    presets.find((p) => !done.has(p.id)) ??
    presets[0];
  const [presetId, setPresetId] = useState(initial?.id ?? '');
  const preset = presets.find((p) => p.id === presetId) ?? initial;
  const [level, setLevel] = useState(preset?.level ?? r.simLevel);

  const applyPreset = (id: string) => {
    setPresetId(id);
    const p = presets.find((x) => x.id === id);
    if (p) setLevel(p.level);
  };

  const commit = () => {
    if (!preset) return;
    patch({
      ...progress.value,
      rateOfReaction: {
        ...progress.value.rateOfReaction,
        activeConditionId: preset.id,
        selectedVariable: preset.label,
        simLevel: level,
        simCatalystOn: preset.catalystOn,
      },
    });
    onContinue();
  };

  return (
    <section class="lesson-panel">
      <h1 class="title-large">Choose the variable</h1>
      <p class="body-medium">{t('ror.run.illustrative')}</p>
      <div role="radiogroup" aria-label="Variable">
        {presets.map((opt) => (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={presetId === opt.id}
            class={['choice-row', presetId === opt.id ? 'choice-row--on' : ''].join(' ')}
            onClick={() => applyPreset(opt.id)}
          >
            {opt.label}
            {done.has(opt.id) ? ` · ${t('ror.done')}` : ''}
          </button>
        ))}
      </div>
      {factor !== 'CAT' && (
        <label class="field-label">
          {t('ror.variable.slider')}
          <input
            type="range"
            class="m3-slider"
            min={0}
            max={100}
            value={Math.round(level * 100)}
            onInput={(e) => setLevel(Number((e.target as HTMLInputElement).value) / 100)}
          />
        </label>
      )}
      <Button variant="filled" fullWidth disabled={!preset} onClick={commit}>
        {t('ror.start')}
      </Button>
    </section>
  );
}

function RunStep({
  patch,
  setLive,
}: {
  patch: (s: ProgressState) => void;
  setLive: (m: string) => void;
}) {
  const r = progress.value.rateOfReaction;
  const factor = r.currentFactor ?? 'SA';
  const config: SimulationConfig = {
    factor,
    level: r.simLevel,
    catalystOn: r.simCatalystOn,
  };
  const measureKind = measureKindForFactor(factor);
  const [started, setStarted] = useState(false);
  const [running, setRunning] = useState(false);
  const [canRecord, setCanRecord] = useState(false);
  const [result, setResult] = useState({ timeSec: 0, reading: 0 });

  const saveAndAdvance = () => {
    const preset =
      presetsForFactor(factor).find((p) => p.id === r.activeConditionId) ??
      presetsForFactor(factor)[0];
    if (!preset) return;
    const row: ObservationRow = {
      conditionId: preset.id,
      conditionLabel: preset.label,
      timeSec: result.timeSec,
      reading: result.reading,
      timeDisplay: formatStopwatch(result.timeSec),
    };
    let state = recordObservation(progress.value, row);
    state = advanceLesson(state);
    patch(state);
    setLive(t('ror.saved'));
  };

  return (
    <section class="lesson-panel">
      <h1 class="title-large">{canRecord ? t('ror.run.endpoint') : t('ror.running')}</h1>
      <p class="body-medium">{ILLUSTRATIVE_NOTE}</p>
      <Card class="token-slot">TBD_TEACHER_ENDPOINT</Card>
      <ReactionSimulation
        key={r.activeConditionId ?? 'run'}
        config={config}
        measureKind={measureKind}
        running={running}
        onTick={() => setLive(t('ror.running'))}
        onComplete={(timeSec, reading) => {
          setResult({ timeSec, reading });
          setCanRecord(true);
          setRunning(false);
          setLive(t('ror.run.endpoint'));
        }}
      />
      {!started && (
        <Button
          variant="filled"
          fullWidth
          onClick={() => {
            setStarted(true);
            setRunning(true);
            setLive(t('ror.running'));
          }}
        >
          <IconPlay /> {t('ror.run.start')}
        </Button>
      )}
      {started && (
        <Button variant="filled" fullWidth disabled={!canRecord} onClick={saveAndAdvance}>
          {t('ror.record')}
        </Button>
      )}
    </section>
  );
}

function RecordStep({ patch, onContinue }: { patch: (s: ProgressState) => void; onContinue: () => void }) {
  const rows = observationsForFactor(progress.value);
  const more = pendingPresets(progress.value) > 0;
  const presets = presetsForFactor(progress.value.rateOfReaction.currentFactor ?? 'SA');
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.table')}</h1>
      <p class="body-medium">{t('ror.run.illustrative')}</p>
      <ul class="obs-table">
        {presets.map((p) => {
          const row = rows.find((r) => r.conditionId === p.id);
          return (
            <li key={p.id}>
              <Card>
                <p class="title-medium">{p.label}</p>
                {row ? (
                  <p class="body-medium">
                    {t('ror.time')}: {row.timeDisplay} · Reading {row.reading} · TBD_TEACHER_MEASURE
                  </p>
                ) : (
                  <p class="body-medium">{t('ror.not_started')}</p>
                )}
              </Card>
            </li>
          );
        })}
      </ul>
      {rows.length > 0 && (
        <>
          <h2 class="title-medium">{t('ror.graph.soFar')}</h2>
          <ObservationChart rows={rows} />
        </>
      )}
      <Button
        variant="filled"
        fullWidth
        onClick={() => {
          if (more) {
            patch(goToStep(progress.value, 'variable'));
          } else {
            onContinue();
          }
        }}
      >
        {more ? t('ror.repeat') : t('ror.graph')}
      </Button>
    </section>
  );
}

function GraphStep({ onContinue }: { onContinue: () => void }) {
  const rows = observationsForFactor(progress.value);

  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('ror.graph')}</h1>
      <p class="token-slot">TBD_TEACHER_GRAPH</p>
      <p class="body-medium">{t('ror.run.illustrative')}</p>
      <ObservationChart rows={rows} title="Observation times (illustrative)" />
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
            const back = returnStepAfterLanguage(progress.value);
            patch({
              ...progress.value,
              rateOfReaction: { ...progress.value.rateOfReaction, lessonStep: back },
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
