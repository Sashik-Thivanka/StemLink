import { describe, expect, it } from 'vitest';
import {
  endpointSeconds,
  illustrativeRate,
  presetsForFactor,
  snapshotAt,
} from './simulation-model';

describe('illustrativeRate', () => {
  it('increases with surface level', () => {
    const slow = illustrativeRate({ factor: 'SA', level: 0.1, catalystOn: false });
    const fast = illustrativeRate({ factor: 'SA', level: 0.9, catalystOn: false });
    expect(fast).toBeGreaterThan(slow);
  });

  it('is faster with catalyst on', () => {
    const off = illustrativeRate({ factor: 'CAT', level: 0.5, catalystOn: false });
    const on = illustrativeRate({ factor: 'CAT', level: 0.5, catalystOn: true });
    expect(on).toBeGreaterThan(off);
  });
});

describe('snapshotAt', () => {
  it('marks complete at endpoint', () => {
    const cfg = { factor: 'SA' as const, level: 0.8, catalystOn: false };
    const end = endpointSeconds(cfg);
    const snap = snapshotAt(cfg, end);
    expect(snap.complete).toBe(true);
    expect(snap.reading).toBe(100);
  });
});

describe('presetsForFactor', () => {
  it('returns at least two catalyst conditions', () => {
    expect(presetsForFactor('CAT').length).toBeGreaterThanOrEqual(2);
  });
});