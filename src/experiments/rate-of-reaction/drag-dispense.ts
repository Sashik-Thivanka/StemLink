import type { SetupItemId } from './lesson-types';

export type DispenseRow = {
  id: SetupItemId;
  labelToken: string;
  required: boolean;
  added: boolean;
};

export function rowsForFactor(factor: string): DispenseRow[] {
  if (factor === 'TEMP') {
    return [
      { id: 'solutions', labelToken: 'TBD_TEACHER_PAIRINGS', required: true, added: false },
      { id: 'thermometer', labelToken: 'TBD_TEACHER_MEASURE', required: true, added: false },
    ];
  }
  if (factor === 'CONC') {
    return [{ id: 'solutions', labelToken: 'TBD_TEACHER_CONC', required: true, added: false }];
  }
  if (factor === 'CAT') {
    return [
      { id: 'solutions', labelToken: 'TBD_TEACHER_PAIRINGS', required: true, added: false },
      { id: 'catalyst', labelToken: 'TBD_TEACHER_CAT', required: true, added: false },
    ];
  }
  return [
    { id: 'solid', labelToken: 'TBD_TEACHER_PAIRINGS', required: true, added: false },
    { id: 'acid', labelToken: 'TBD_TEACHER_CONTROLS', required: true, added: false },
    { id: 'timer', labelToken: 'TBD_TEACHER_MEASURE', required: true, added: false },
  ];
}

export function applyAdded(rows: DispenseRow[], addedMap: Record<string, boolean>): DispenseRow[] {
  return rows.map((row) => ({ ...row, added: Boolean(addedMap[row.id]) }));
}

export function addRowItem(rows: DispenseRow[], id: SetupItemId): DispenseRow[] {
  return rows.map((row) => (row.id === id ? { ...row, added: true } : row));
}

export function allRequiredAdded(rows: DispenseRow[]): boolean {
  return rows.filter((r) => r.required).every((r) => r.added);
}

export function firstMissing(rows: DispenseRow[]): DispenseRow | undefined {
  return rows.find((r) => r.required && !r.added);
}

export function rowAccessibleName(row: DispenseRow, addedLabel: string, addLabel: string): string {
  const status = row.added ? addedLabel : addLabel;
  return `${row.labelToken}. ${status}`;
}