/** Swappable lab equipment renderer. Replace `render2d` with a 3D backend later; lesson code keys by `equipmentId` only. */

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
          <rect x="40" y="70" width="40" height="14" rx="2" fill="#F0ECF6" opacity="0.9" />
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
          <circle cx="52" cy="80" r="3" fill="#5B4FC4" opacity="0.5" />
          <circle cx="64" cy="76" r="2.5" fill="#5B4FC4" opacity="0.5" />
        </>
      );
    case 'dropper':
      return (
        <>
          <path d="M52 24 h16 v20 l8 40 h-32 l8-40z" fill="#FFFFFF" stroke="#1C1B20" stroke-width="2" />
          <circle cx="60" cy="88" r="4" fill="#5B4FC4" />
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