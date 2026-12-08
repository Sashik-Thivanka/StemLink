import { render } from 'preact';
import { describe, expect, it } from 'vitest';
import axe from 'axe-core';
import { App } from './app';

describe('accessibility', () => {
  it('home has no serious axe violations', async () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    location.hash = '#/';
    render(<App />, root);
    const results = await axe.run(root);
    const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
    expect(serious).toEqual([]);
    root.remove();
  });
});