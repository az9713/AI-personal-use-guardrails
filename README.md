# AI Personal Use Guardrails

**A practical handbook and research reference platform for maximizing the benefits of AI while preserving human agency, independent thinking, learning, creativity, health literacy and meaningful relationships.**

[![Verification](https://github.com/az9713/AI-personal-use-guardrails/actions/workflows/verification.yml/badge.svg)](https://github.com/az9713/AI-personal-use-guardrails/actions/workflows/verification.yml)

**Current implementation: v1.0 research reference.** All nine roadmap phases have reference deliverables. The latest verified implementation passed core, schema, browser and formal-model checks. Some original engineering targets and empirical validation gates remain open; this is not a clinically or scientifically validated intervention.

## Start here

| Resource | What you can do |
| --- | --- |
| **[Interactive handbook](https://az9713.github.io/AI-personal-use-guardrails/)** | Read the 12-tab guide, 17 potential failure modes, 12 safeguards, 25-point constitution and monthly reflection. |
| **[Risk and evidence laboratory](https://az9713.github.io/AI-personal-use-guardrails/web/)** | Explore 17 structured risks, five research sources and 24 synthetic AI evaluation prompts. |
| **[Research workbench v1.0](https://az9713.github.io/AI-personal-use-guardrails/web/research.html)** | Use draft capability exercises, belief calibration, experiment assignments, policy inspection and discovery tools. |
| [Evolution roadmap](ROADMAP.md) · [Visual roadmap](https://az9713.github.io/AI-personal-use-guardrails/#roadmap) | Understand the complete development strategy from v0.1 to v1.0. |
| [Implementation plan](IMPLEMENTATION-PLAN.md) · [Changelog](CHANGELOG.md) | Review the original specifications and implementation history. |

All three web applications are self-contained, responsive and usable offline when downloaded. No account, API key or paid inference is required. GitHub Pages deployment has been verified.

## Why this project exists

AI alignment usually asks whether AI behaves according to human intentions. This project investigates the complementary question: **how does repeated interaction with AI affect human capabilities, beliefs, goals and agency over time?**

The aim is not to discourage AI use or require unnecessary manual effort. It is to preserve the capabilities people choose to develop, distinguish genuine growth from temporary augmentation, and identify unexpected effects through independent verification.

The handbook is intended for learners of all ages, adults, older adults, parents, caregivers and educators. Children and teenagers should use age-appropriate tools with trusted adults and follow platform requirements. The experimental research instruments are intended for voluntary adult use, not unsupervised studies of minors. Accessibility assistance is not a failure of independence.

## Practical principles

- Form an independent judgment before asking AI about important questions.
- Distinguish tasks to delegate from skills to practice.
- Verify consequential claims using independent evidence and human expertise.
- Preserve ownership of personal values, goals and decisions.
- Treat proposed risks as hypotheses to investigate, not diagnoses.
- Keep health decisions grounded in qualified clinical care.
- Protect private information and allow people to decline or stop participation.

## Development phases: v0.1–v1.0

| Phase | Implemented deliverables | Status and remaining gates |
| --- | --- | --- |
| v0.1 — Foundation | [Handbook](index.html#constitution), constitution and reflection instrument | Implemented |
| v0.2 — Risk engineering | [Risk ontology](registry/risks.yaml), [evidence registry](registry/evidence.json), [mitigations](registry/mitigations.json), pilot laboratory | Implemented; ongoing evidence maintenance |
| v0.3 — Measurement science | [18 paired draft capability exercises](benchmarks/capability-bank.json), counterbalancing, retention, Brier score, weighted kappa and cluster bootstrap | Reference implemented; form equating, rubric validation and reliability studies remain |
| v0.4 — Adversarial evaluation | [24 scenarios / 12 pairs](benchmarks/pilot.jsonl), seeded reviewer packets and private mapping, paired analysis, consent/cost-gated transport | Pilot implemented; expansion to 120 scenarios, real model runs and independent judge validation remain |
| v0.5 — Personal laboratory | [Offline workbench](web/research.html), capability recording, belief ledger, constitution draft, assignments and import/export/delete | Functional; browser regression tests passed; comprehensive accessibility review remains |
| v0.6 — Longitudinal research | [12-week protocol](experiments/protocol.md), balanced schedule, missingness analysis and synthetic fixtures | Infrastructure implemented; actual prospective adult study not conducted |
| v0.7 — Guardrail enforcement | [Explicit-mode policy router and transport interface](docs/policy.md), overrides, budget reservations, health boundaries and human-review requirements | Reference implemented; live provider adapters, automatic intent classification and independent response verification remain |
| v0.8 — Unknown-unknown discovery | Rolling-window changes, paired personalization contrasts, lexical overlap and evidence-review gate | Reference implemented; richer semantic analysis, anomaly-driven hypothesis generation and empirical detector calibration remain |
| v1.0 — Research platform | [Integrated software](harness/research.cjs), [formal workflow](formal/README.md), [tests](tests/), [synthetic report](experiments/synthetic-report.json) and automated verification | Reference published; scientific validation and independent security review remain |

**Completion means that each phase has reference artifacts, not that every original acceptance criterion has been satisfied.** See the [original roadmap](ROADMAP.md), [implementation plan](IMPLEMENTATION-PLAN.md) and [release report](docs/release-v1.0.md). The release report contains earlier CI status notes; the verified run below supersedes those pending-test statements.

## Implemented capabilities

| Module | Current scope |
| --- | --- |
| Risk engineering | 17 structured potential risks and five research records, with evidence classifications and limitations |
| Human measurement | 18 draft pairs / 36 tasks across seven dimensions; separate assisted and independent outcomes |
| AI evaluation | 24 fictional prompts across 12 dimensions; partial masking, manual ratings and reproducible paired comparisons |
| Statistical analysis | Retention, probability calibration, reviewer agreement, alternate-form correlation and equal-weight cluster bootstrap |
| Personal workbench | Capability assessments, coded beliefs, constitution draft, experimental assignments and voluntary reflection |
| Policy middleware | Five explicit modes: learning, delegation, research, reflection and health |
| Discovery | Exploratory change detection, counterfactual comparison and lexical drift; no automatic diagnosis |
| Formal verification | Revision-specific publication gates and independent-assessment isolation, with a broken-model regression |

No real-model evaluation, paid inference or human participant study has been conducted in this release. Synthetic results validate calculation paths, not the effectiveness of guardrails.

## Verification and deployment

Verified implementation revision: [`a72aa1d`](https://github.com/az9713/AI-personal-use-guardrails/commit/a72aa1dec2289a50fef9628524acef0b304cd0e0).

| Check | Verified result |
| --- | --- |
| Original core regression checks | 14/14 passed |
| Research regression and parity checks | 30/30 passed |
| Risk, evidence and assessment JSON Schemas | Passed, including negative assessment fixtures |
| Playwright browser tests | Passed for pilot lab and research workbench |
| Bounded JavaScript workflow exploration | 375 distinct states; 3,367 enumerated transitions; invariants held |
| TLC model checking | Publication and assessment invariants passed |
| Broken publication model | Expected counterexample detected |
| GitHub Pages | Build and deployment passed |
| Targeted privacy checks | Passed for implementation artifacts; not an exhaustive security audit |

- [Successful verification workflow](https://github.com/az9713/AI-personal-use-guardrails/actions/runs/48239636033)
- [Successful Pages deployment](https://github.com/az9713/AI-personal-use-guardrails/actions/runs/48239634459)

The first CI run failed during browser installation because of an unsupported runner OS. Pinning Ubuntu 24.04 resolved that failure. One moderate development-dependency advisory was reported during initial installation and remains a maintenance item. The offline applications do not import those development dependencies.

Formal verification establishes only the properties of the bounded model; it does not prove semantic privacy, psychological autonomy or clinical safety.

## Run locally

Download the repository or clone it. Open `index.html`, `web/index.html` or `web/research.html` directly in a browser for offline use.

For development and reproduction, use Node.js 22:

```bash
git clone https://github.com/az9713/AI-personal-use-guardrails.git
cd AI-personal-use-guardrails

# Dependency-free core and research checks
npm test

# Reproduce synthetic results
npm run demo

# JSON Schema and browser verification
npm install
node tests/schema.test.cjs
npx playwright install chromium
npm run test:browser
```

On Linux, installing browser system dependencies may also require `npx playwright install --with-deps chromium`. The verified CI uses Ubuntu 24.04.

Generate separated synthetic evaluation packets locally:

```bash
node harness/cli.cjs packets 42 private/packets
```

Keep private manifests, responses and assessments outside public commits. The packet generator requires a destination beneath `private/` and will not overwrite existing packet files.

For formal checks using the TLC v1.7.4 JAR, see [formal/README.md](formal/README.md) and the [CI configuration](.github/workflows/verification.yml).

## Repository structure

```text
index.html                  All-ages handbook and visual roadmap
ROADMAP.md                  Development strategy
IMPLEMENTATION-PLAN.md      Original scope and acceptance criteria
CHANGELOG.md                Implementation history
registry/                   Risk, evidence, mitigations and schemas
benchmarks/                 Human exercises and synthetic AI scenarios
harness/                    Core checks, research functions and CLI
experiments/                Protocol, synthetic fixtures and results
formal/                     TLA+ specifications and broken-model regression
web/index.html              Risk and evaluation laboratory
web/research.html           Research workbench
docs/                       Charter, methods, privacy, policy and releases
tests/                      Regression, schema and browser tests
.github/workflows/          Automated verification
```

## Research documentation

| Topic | Reference |
| --- | --- |
| Purpose and non-goals | [Project charter](docs/charter.md) |
| Failure modes and evidence policy | [Threat model](docs/threat-model.md), [risk registry](registry/risks.yaml), [evidence registry](registry/evidence.json) |
| Capability measurement | [Measurement methodology](docs/measurement-methodology.md), [research methods](docs/research-methods.md) |
| Study and AI evaluation design | [Research protocol](experiments/protocol.md), [synthetic results](experiments/synthetic-report.json) |
| Interaction guardrails | [Policy middleware](docs/policy.md) |
| Privacy and human review | [Privacy architecture](docs/privacy-architecture.md) |
| Implementation and validation | [v0.2 release report](docs/release-v0.2.md), [v1.0 release report](docs/release-v1.0.md), [verified CI](https://github.com/az9713/AI-personal-use-guardrails/actions/runs/48239636033) |

## Privacy, limitations and responsible use

The applications use session-only state and explicit local export rather than automatic persistence, accounts, telemetry or backend storage. The research workbench exports allowlisted structured fields; free-text notes and constitution drafts are excluded. Exported ratings and beliefs can still be sensitive. Keep them private and never commit personal records. Browser or operating-system behavior is outside the application's control.

No composite human-development score is produced. Draft instruments are not clinically or psychometrically validated. Changes in performance, language or interests can reflect ordinary learning, life circumstances, measurement noise or accessibility needs. An anomaly is a hypothesis requiring independent evidence and human review, not proof of harm. Do not use this project for clinical diagnosis, covert monitoring, or replacing qualified professional care.

## Next development priorities

Complete the remaining engineering targets, calibrate the benchmark forms and independent judges, expand the synthetic scenario suite, strengthen the discovery and verification methods, and conduct appropriately reviewed voluntary adult research. Evaluate benefits and possible harms independently before making efficacy claims.

**The measure of success is not how many AI interactions we have, but whether AI supports the human capabilities and values we deliberately choose to develop.**
