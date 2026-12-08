/** 2D lab equipment renderer. Lesson code keys apparatus by `equipmentId` only. */

import type { JSX } from 'preact';

export type EquipmentId =
  | 'conical-flask'
  | 'beaker'
  | 'timer'
  | 'metal-strips'
  | 'gas-jar'
  | 'copper-hydration'
  | 'dropper';

type Props = {
  equipmentId: EquipmentId;
  class?: string;
  'aria-hidden'?: boolean;
  hydrationState?: string;
};

export function LabAsset({ equipmentId, class: className, hydrationState }: Props) {
  return (
    <svg
      class={className}
      viewBox="0 0 120 120"
      width="120"
      height="120"
      aria-hidden="true"
      focusable="false"
    >
      {render2d(equipmentId, hydrationState)}
    </svg>
  );
}

function render2d(id: EquipmentId, hydrationState?: string): JSX.Element {
  switch (id) {
    case 'conical-flask':
      return (
        <>
          <ellipse cx="60" cy="100" rx="48" ry="12" fill="#E4DFFF" />
          <path
            d="M42 28 h36 v28 l18 44 h-72 l18-44z"
            fill="#FFFFFF"
            stroke="#1C1B20"
            stroke-width="2.5"
            stroke-linejoin="round"
          />
          <circle cx="78" cy="52" r="5" fill="#FFDDB8" stroke="#1C1B20" stroke-width="1.5" />
        </>
      );
    case 'beaker':
      return (
        <>
          <ellipse cx="60" cy="98" rx="40" ry="10" fill="#E4DFFF" />
          <path
            d="M36 34 h48 v56 q-24 14 -48 0z"
            fill="#FFFFFF"
            stroke="#1C1B20"
            stroke-width="2.5"
          />
          <rect x="40" y="70" width="40" height="14" rx="2" fill="#DDF2F1" opacity="0.95" />
        </>
      );
    case 'timer':
      return (
        <>
          <rect x="28" y="32" width="64" height="48" rx="10" fill="#FFFFFF" stroke="#1C1B20" stroke-width="2" />
          <text x="60" y="64" text-anchor="middle" font-size="14" fill="#47464F" font-family="Roboto, sans-serif">
            TBD
          </text>
        </>
      );
    case 'metal-strips':
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${20 + i * 32}, 0)`}>
              <path d="M8 40 h16 v56 h-16z" fill="#FFD8EC" stroke="#1C1B20" stroke-width="2" />
              <path d="M0 96 h32 v8 h-32z" fill="#FFFFFF" stroke="#1C1B20" stroke-width="2" />
            </g>
          ))}
        </>
      );
    case 'gas-jar':
      return (
        <>
          <rect x="44" y="28" width="32" height="64" rx="6" fill="#FFFFFF" stroke="#1C1B20" stroke-width="2" />
          <ellipse cx="60" cy="96" rx="36" ry="10" fill="#E4DFFF" />
          <circle cx="52" cy="80" r="3" fill="#4CC9C4" opacity="0.5" />
          <circle cx="64" cy="76" r="2.5" fill="#4CC9C4" opacity="0.5" />
        </>
      );
    case 'dropper':
      return (
        <>
          <path d="M52 24 h16 v20 l8 40 h-32 l8-40z" fill="#FFFFFF" stroke="#1C1B20" stroke-width="2" />
          <circle cx="60" cy="88" r="4" fill="#4CC9C4" />
        </>
      );
    case 'copper-hydration':
      return <CopperHydrationLayers state={hydrationState ?? 'dehydrated'} />;
    default:
      return <></>;
  }
}

const BED_FILLS: Record<string, string[]> = {
  dehydrated: ['#F5F5F5', '#F5F5F5', '#F5F5F5', '#F5F5F5'],
  'adding-water': ['#DDF2F1', '#DDF2F1', '#DDF2F1', '#DDF2F1'],
  hydrating: ['#9FDEDB', '#4CC9C4', '#4CC9C4', '#0ABAB5'],
  hydrated: ['#0ABAB5', '#0ABAB5', '#0ABAB5', '#0ABAB5'],
};

export type ReactionBenchAnim = {
  liquidFill: string;
  liquidHeight: number;
  bubbleOpacity: number;
  bubbleDots: { id: number; x: number; y: number; r: number }[];
  gasProgress: number;
  timerLabel: string;
  showGasJar: boolean;
};

/** Live reaction bench — layer ids match lesson animation hooks. */
export function ReactionBenchSvg({ className, anim }: { className?: string; anim: ReactionBenchAnim }) {
  const liquidH = 24 + anim.liquidHeight * 40;
  const liquidY = 128 - liquidH;
  return (
    <svg
      class={className}
      viewBox="0 0 320 220"
      role="img"
      aria-label="Reaction apparatus animation"
      focusable="false"
    >
      <title>2D simulation bench</title>
      <ellipse cx="120" cy="188" rx="88" ry="18" fill="#E4DFFF" />
      <rect x="24" y="16" width="272" height="8" rx="4" fill="#F0ECF6" />
      <text x="32" y="12" font-size="10" fill="#47464F" font-family="Roboto, sans-serif">
        Illustrative · TBD_TEACHER
      </text>
      <g id="beaker-assembly" transform="translate(48, 40)">
        <path
          d="M36 20 h48 v52 l24 72 h-96 l24-72 v-52z"
          fill="#FFFFFF"
          stroke="#1C1B20"
          stroke-width="2.5"
        />
        <rect
          id="beaker-liquid-level"
          x="44"
          y={liquidY}
          width="80"
          height={liquidH}
          fill={anim.liquidFill}
          stroke="none"
          class="reaction-liquid"
        />
        <g id="beaker-bubbles" class="bubbles" style={{ opacity: String(anim.bubbleOpacity) }}>
          {anim.bubbleDots.map((b) => (
            <circle key={b.id} id={`beaker-bubble-${b.id}`} cx={b.x} cy={b.y} r={b.r} fill="#4CC9C4" opacity="0.55" />
          ))}
        </g>
      </g>
      {anim.showGasJar && (
        <g id="gas-jar-assembly" transform="translate(200, 48)">
          <rect x="0" y="0" width="56" height="120" rx="8" fill="#FFF" stroke="#787680" stroke-width="2" />
          <rect
            id="gas-jar-gas"
            x="8"
            y={120 - anim.gasProgress * 90}
            width="40"
            height={anim.gasProgress * 90}
            fill="#FFDDB8"
            rx="4"
          />
          <text x="28" y="140" text-anchor="middle" font-size="11" fill="#1C1B20">
            TBD_TEACHER_GAS
          </text>
        </g>
      )}
      <g id="timer-assembly" transform="translate(248, 168)">
        <rect x="0" y="0" width="48" height="36" rx="8" fill="#FFF" stroke="#1C1B20" stroke-width="1.5" />
        <text id="timer-display" x="24" y="22" text-anchor="middle" font-size="10" fill="#1C1B20" font-family="Roboto, sans-serif">
          {anim.timerLabel}
        </text>
      </g>
    </svg>
  );
}

function CopperHydrationLayers({ state }: { state: string }) {
  const fills = BED_FILLS[state] ?? BED_FILLS.dehydrated!;
  const showCrystals = state === 'hydrating' || state === 'hydrated';
  return (
    <g class="hydration-asset" data-state={state}>
      <ellipse cx="60" cy="100" rx="48" ry="14" fill="#E4DFFF" />
      <path d="M40 36 h40 v32 l20 36 h-80 l20-36z" fill="#FFF" stroke="#1C1B20" stroke-width="2" />
      {fills.map((fill, i) => (
        <rect
          key={i}
          class={`hydration-bed bed-${i}`}
          x={44 - i}
          y={72 + i * 8}
          width={32 + i * 4}
          height={8}
          rx={2}
          fill={fill}
        />
      ))}
      {showCrystals &&
        [0, 1, 2].map((i) => (
          <path
            key={i}
            class="hydration-crystal"
            d="M50 58 l6 8 -6 8 -6 -8 z"
            transform={`translate(${i * 14}, ${i * -4})`}
            fill={i === 1 ? '#FFDDB8' : '#FFFFFF'}
            stroke="#1C1B20"
            stroke-width="1.5"
          />
        ))}
    </g>
  );
}