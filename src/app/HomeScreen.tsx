import { t } from '../core/i18n';
import { homeContinueLabel, practicalPercent, progress } from '../core/progress';
import { setReduceMotion, settings } from '../core/settings';
import { METAL_REACTIVITY, RATE_OF_REACTION } from '../route';
import { LabAsset } from '../experiments/rate-of-reaction/LabAsset';
import { AssistChip, Button, Card } from '../ui/primitives';

const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function HomeScreen() {
  const cont = homeContinueLabel();
  const rorPct = practicalPercent('rate-of-reaction');
  const rorDone = progress.value.rateOfReaction.completedFactorSteps;
  const rorTotal = progress.value.rateOfReaction.totalFactorSteps;

  return (
    <div class="home">
      <h1 class="headline-medium">{t('home.title')}</h1>

      <Card variant="hero" class="home-hero">
        <p class="label-large hero-kicker">{t('home.continue')}</p>
        <h2 class="title-medium">{cont.title}</h2>
        <p class="body-large">{cont.subtitle}</p>
        <div class="home-hero__row">
          <Button variant="filled" class="hero-start" onClick={() => (location.hash = RATE_OF_REACTION)}>
            {t('home.start')}
          </Button>
          <LabAsset equipmentId="conical-flask" class="home-hero__art" />
        </div>
      </Card>

      <h2 class="title-large section-title">{t('home.progress')}</h2>
      <Card class="progress-card">
        <div class="progress-card__head">
          <span class="title-medium">{t('ror.title')}</span>
          <span class="body-medium">{rorPct}%</span>
        </div>
        <div
          class="m3-linear"
          role="progressbar"
          aria-label={t('ror.title')}
          aria-valuenow={rorPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div class="m3-linear__track">
            <div class="m3-linear__indicator" style={{ width: `${rorPct}%` }} />
          </div>
        </div>
        <p class="label-medium meta">
          {t('home.stepsFraction', { done: rorDone, total: rorTotal })}
        </p>
      </Card>

      <Card class="progress-card">
        <div class="progress-card__head">
          <span class="title-medium">{t('metal.title')}</span>
          <span class="body-medium">{practicalPercent('metal-reactivity')}%</span>
        </div>
        <div
          class="m3-linear"
          role="progressbar"
          aria-label={t('metal.title')}
          aria-valuenow={0}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div class="m3-linear__track">
            <div class="m3-linear__indicator" style={{ width: '0%' }} />
          </div>
        </div>
        <p class="label-medium meta">{t('home.notStarted')}</p>
      </Card>

      <Card class="progress-card progress-card--compact">
        <div class="progress-card__head">
          <span class="title-medium">{t('home.gasPrep')}</span>
          <AssistChip>{t('home.comingSoon')}</AssistChip>
        </div>
      </Card>

      <h2 class="title-large section-title">{t('home.upNext')}</h2>
      <div class="up-next-scroll">
        <Card class="up-next-card">
          <AssistChip>{t('home.practicalChip')}</AssistChip>
          <p class="title-medium">{t('metal.title')}</p>
          <Button variant="filled" onClick={() => (location.hash = METAL_REACTIVITY)}>
            {t('home.open')}
          </Button>
          <LabAsset equipmentId="metal-strips" class="up-next-art" />
        </Card>
        <Card class="up-next-card">
          <AssistChip>{t('home.comingSoon')}</AssistChip>
          <p class="title-medium">{t('home.gasTests')}</p>
          <LabAsset equipmentId="gas-jar" class="up-next-art" />
        </Card>
      </div>

      <h2 id="home-read" class="title-large section-title">
        {t('home.read')}
      </h2>
      <Card class="read-card">
        <p class="title-medium">{t('home.safetyRead')}</p>
        <p class="body-medium token-slot">TBD_TEACHER_SAFETY</p>
      </Card>
      <Card class="read-card">
        <p class="title-medium">{t('home.definitionRead')}</p>
        <p class="body-medium token-slot">TBD_TEACHER_DEFINITION</p>
      </Card>

      <section id="home-settings" class="home-settings" aria-labelledby="home-settings-title">
        <h2 id="home-settings-title" class="title-large section-title">
          {t('settings.title')}
        </h2>
        <Card>
          <label class="settings-row">
            <input
              type="checkbox"
              checked={settings.value.reduceMotion}
              onChange={(e) => setReduceMotion((e.target as HTMLInputElement).checked)}
            />
            <span>{t('settings.reduceMotion')}</span>
          </label>
        </Card>
      </section>

      <h2 class="title-large section-title visually-hidden">Week</h2>
      <div class="week-strip" role="list" aria-label="Week">
        {weekdays.map((d, i) => (
          <span
            key={i}
            role="listitem"
            class={['week-pill', i === 2 ? 'week-pill--today' : ''].filter(Boolean).join(' ')}
          >
            {d}
          </span>
        ))}
      </div>
    </div>
  );
}