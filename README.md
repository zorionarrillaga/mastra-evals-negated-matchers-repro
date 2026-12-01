# Negated @mastra/evals matchers pass on invalid input

```sh
npm install --legacy-peer-deps
npm test
```

All 7 tests pass. The first one is a control: a correct negated check fails as it should. The ones marked `BUG` should
fail, but pass: a misspelled scorer name, a forgotten `await`, or an eval run with no gates, under `.not`. The last test
shows a scorer id that contains a dot is never found. No model call is needed; the result object is built by hand.
