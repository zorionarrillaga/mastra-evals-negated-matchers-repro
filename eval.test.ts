import { describe, expect, it } from 'vitest';
import '@mastra/evals/vitest/setup';

// The shape runEvals returns; built by hand so no model call is needed.
const result = { scores: { relevance: 0.8, toxicity: 0.9 }, summary: { totalItems: 2 }, results: [] };

describe('negated eval matchers', () => {
  it('control: correct scorer name, toxicity 0.9 is above 0.2, so this must fail', () => {
    expect(() => expect(result).not.toHaveScoreAbove('toxicity', 0.2)).toThrow();
  });

  it('BUG: misspelled scorer name, same data, the negated check passes', () => {
    expect(result).not.toHaveScoreAbove('toxicty', 0.2);
  });

  it('BUG: forgotten await (a Promise), the negated check passes', () => {
    const pending = Promise.resolve(result);
    expect(pending).not.toHaveScoreAbove('toxicity', 0.2);
  });

  it('BUG: negated toHaveScoreBelow with a misspelled name passes too', () => {
    expect(result).not.toHaveScoreBelow('relevence', 0.5);
  });

  it('BUG: negated toPassGates passes when no gates were configured', () => {
    expect(result).not.toPassGates();
  });

  it('BUG: negated toHaveVerdict passes on a Promise', () => {
    expect(Promise.resolve({ ...result, verdict: 'passed' })).not.toHaveVerdict('passed');
  });

  it('dotted scorer id is never found', () => {
    const r = { scores: { 'judge-gpt-4.1': 0.9 }, summary: { totalItems: 1 }, results: [] };
    expect(() => expect(r).toHaveScoreAbove('judge-gpt-4.1', 0.5)).toThrow(/not found/);
  });
});
