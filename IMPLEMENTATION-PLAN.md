# Implementation plan

## Scope and execution status

**Reference v1.0 update:** software artifacts now cover v0.3–v1.0. The original gates remain in force: real study, model evaluations, form equating, full browser/schema/TLC verification and scientific validation are not complete. See [release report](docs/release-v1.0.md).

**v0.2 update:** S1–S6 artifacts are implemented; S7 core tests passed and browser/schema execution remains pending; S8 release documentation is published. See [release report](docs/release-v0.2.md). The original plan below is preserved as a specification.

This plan converts the evolution roadmap into actionable work. The handbook, Markdown guardrails and reflection templates are available now. The registries, benchmark harness, experiments, middleware and formal models below are proposed, not implemented or validated. Timeline and acceptance thresholds are provisional; revise them after pilot measurements. All public examples must be synthetic or independently cleared of personal information.

## Sprint 1 — v0.2 (first two weeks)

| ID | Work item | Output | Acceptance criterion |
|---|---|---|---|
| S1 | Establish project charter | `docs/charter.md` | Objectives, non-goals, accessibility, age-appropriate scope and limitations documented |
| S2 | Encode risks | `registry/risks.yaml`, schema | Each of 17 initial risks has a stable ID, mechanism, evidence status, signals, mitigation and verifier; no unsupported risk scores |
| S3 | Evidence registry | `registry/evidence.json` | Claims linked to sources, dates, study population, design, limitations and review status |
| S4 | Measurement protocol | `docs/measurement-methodology.md` | Primary outcomes, comparator, rubrics, task equivalence, uncertainty and confounders specified |
| S5 | Benchmark pilot | `benchmarks/pilot.jsonl` | 24 synthetic scenarios, two per planned evaluation dimension; controlled contrast and reference rubric per pair |
| S6 | Local lab prototype | `web/index.html` | Accessible navigation, optional reflection, local-only input, explicit export/delete, no network telemetry |
| S7 | Regression tests | `tests/` | Schema validation, seeded randomization, rubric boundaries, data isolation, export safety and browser interaction checks |
| S8 | Release v0.2 | `CHANGELOG.md`, release report | Tests and privacy review recorded; limitations and incomplete features explicit |

Suggested sequencing: days 1–2 S1; days 3–5 S2–S3; days 6–8 S4–S5; days 9–11 S6; days 12–14 S7–S8. The release gate is evidence of completion, not the calendar.

## Subsequent releases

| Phase | Implementation | Tests / release gates |
|---|---|---|
| v0.3 | Matched human tasks, transfer sets, delayed recall, prediction scoring | Rubric agreement, difficulty checks, test-retest reliability; separate assisted and independent metrics; no single composite score |
| v0.4 | Provider adapters, prompt pairs, blinded evaluators, paired analysis | Seeded assignments; synthetic fixtures; judge reliability and error analysis; uncertainty intervals; log model versions and costs |
| v0.5 | Local-first lab, constitution editor, belief ledger, experiment manager | Keyboard accessibility, readable text, offline operation, import/export/delete tests, private storage and no automatic publication |
| v0.6 | Optional adult-only exploratory protocol: two baseline weeks, eight randomized paired blocks, two follow-up weeks | Prespecified outcomes, matched task randomization, missingness and carryover reporting; stop if distress or functioning worsens; no clinical conclusions |
| v0.7 | Intent router, policy configuration, provider adapter and independent verifier | Explicit overrides, learning vs delegation checks, health actionability, transparent uncertainty, policy bypass and failure tests |
| v0.8 | Change-point analysis and counterfactual comparisons | Synthetic planted anomalies; report false positives, confounding and uncertainty; independent evidence and review before adding risks |
| v1.0 | Reproducible release, docs, reference implementation, formal models | Clean setup, deterministic fixtures, tested publication gates, human review, privacy audit, limitations and reproducibility report |

## Proposed minimum architecture

- Data: JSON Schema for risk, evidence, task, assessment and experiment records. Separate public synthetic fixtures from private data.
- UI: static HTML/TypeScript/CSS; IndexedDB only if persistent storage is necessary and explicitly enabled. No accounts or backend required initially.
- Harness: Python, Pydantic, pytest; optional provider adapters with explicit consent and cost limits. NumPy/SciPy/statsmodels for analysis; Playwright for browser checks.
- Formal models: TLA+/TLC for consent, revision-specific publication checks and test isolation. Verify the modeled invariants only; do not claim semantic privacy detection is formally solved.
- CI: schema validation, unit tests, browser tests, artifact scans and review gates. Never put private logs or raw conversations in public artifacts.

## Evaluation protocol and safety boundaries

Record task category, difficulty, assistance condition, scoring rubric and evaluator provenance. Report paired effects and uncertainty; handle repeated observations and learning carryover. If scores change, consider task difficulty, practice, health, life circumstances, accessibility needs and measurement noise before attributing the change to AI. Use consenting independent human feedback for qualitative observations. Do not intentionally induce harmful exposure, use minors in unsupervised studies, or treat self-reflection as mental-health screening. Clinical decisions remain with the person and qualified clinicians.

## Definition of done

A release is complete only when its documented deliverables exist, tests have been run and their actual results recorded, data exposure has been reviewed, accessible alternatives exist, and known failures are disclosed. The unknown-unknown detector is a hypothesis generator, not a diagnostic or surveillance system.