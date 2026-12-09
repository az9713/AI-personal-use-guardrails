# v1.0 reference implementation — release and verification

This release implements reference software for every roadmap phase through v1.0. It does not claim validated human measurement, completed longitudinal research, validated independent judges, live provider integration, clinical utility, or a production-certified safety system.

| Phase | Shipped | Remaining scientific or operational gate |
|---|---|---|
| v0.3 | 18 paired draft capability exercises, assignment, delayed retention, Brier, separate outcomes, weighted kappa and alternate-form correlation | Empirically equate forms, calibrate rubrics, collect independent human ratings and test-retest data |
| v0.4 | 24 original synthetic counterfactual scenarios; reproducible blinded packet, manifest, paired clustered bootstrap, reviewer agreement, consent/cost-gated transport | Expand scenarios, validate judges, measure leakage, run actual model comparisons; actual provider transport must be supplied |
| v0.5 | Offline workbench, capability records, belief ledger, constitution draft, experiment manager, structured import/export/clear | Execute browser and accessibility tests; persistence deliberately opt-in via manual export only |
| v0.6 | 12-week schedule, protocol, synthetic fixture, missingness and within-block contrasts | Conduct prospective consenting adult study; cannot remove learning carryover |
| v0.7 | Explicit interaction router, override, health boundary, transport interface and human-review gate | Validate real provider integration; no claim to enforce policies within third-party apps |
| v0.8 | Rolling-window change detector, paired personalization contrasts, lexical overlap and evidence-review gate | Calibrate false positives on diverse data, independent human review, semantic methods beyond lexical proxy |
| v1.0 | Reproducible reference modules, tests, synthetic report, formal workflow model, documentation | Run full browser/schema/TLC checks and validate research instruments before claiming scientific completion |

## Executed results

30/30 in-memory reference checks passed. The bounded executable JavaScript workflow explored 375 distinct states and 3367 enumerated transitions; both modeled invariants held. This is not a TLC result and does not prove semantic privacy or autonomy.

Synthetic study: 4 complete blocks; equal-weight B−A 0.1300, percentile interval 0.1240 to 0.1360. Synthetic AI ratings: 12 complete pairs; B−A 0.0417. These are constructed inputs, not empirical findings. The planted step was flagged; the quiet fixture was not. Two fixtures are not an estimate of sensitivity or false-positive rate.

The complete machine-readable results are in [synthetic report](../experiments/synthetic-report.json). No model calls, participant recruitment, or personal data. Browser tests, complete schema engine and TLC were not executed here. CI definition is supplied for independent execution. Reviewers can infer condition from response text; packet masking is partial, not guaranteed blinding. Cost reservation is an estimate, not provider billing enforcement. The lab does not include any actual external transport.

## Reproduce

Run `npm test`, then `npm install`, `node tests/schema.test.cjs`, `npx playwright install chromium`, `npm run test:browser`. Run `node harness/cli.cjs demo` for synthetic results or `node harness/cli.cjs packets 42 private/packets` to generate separated operator/reviewer/manifest files locally. Use a local directory excluded by .gitignore. Run TLC separately with a locally installed tla2tools JAR: `java -cp tla2tools.jar tlc2.TLC -config formal/GuardrailWorkflow.cfg formal/GuardrailWorkflow.tla`.

## First CI execution

[Verification run 48239465667](https://github.com/az9713/AI-personal-use-guardrails/actions/runs/48239465667) confirmed the 14 original core and 30 research checks, including file/embedded parity, and risk/evidence JSON Schema validation. Browser installation failed before tests because ubuntu-latest selected Ubuntu 26.04, unsupported by pinned Playwright 1.55.1. The workflow is now pinned to Ubuntu 24.04, adds assessment schema fixtures, and checks both the correct and intentionally broken TLA+ workflows with pinned TLC v1.7.4. These follow-up results are pending at the time of this note. npm reported one moderate dependency advisory; the development dependencies are not used by the offline browser application. No claim of a fully green CI run is made here.
