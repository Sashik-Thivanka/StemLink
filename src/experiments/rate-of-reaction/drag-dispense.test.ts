import { describe, expect, it } from 'vitest';
import { addRowItem, allRequiredAdded, firstMissing, rowsForFactor } from './drag-dispense';

describe('drag-dispense', () => {
  it('lists three rows for surface area', () => {
    expect(rowsForFactor('SA')).toHaveLength(3);
  });

  it('tracks missing acid', () => {
    let rows = rowsForFactor('SA');
    rows = addRowItem(rows, 'solid');
    expect(allRequiredAdded(rows)).toBe(false);
    expect(firstMissing(rows)?.id).toBe('acid');
    rows = addRowItem(rows, 'acid');
    rows = addRowItem(rows, 'timer');
    expect(allRequiredAdded(rows)).toBe(true);
  });
});