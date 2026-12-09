# AI Personal Use Guardrails — v1.0 research reference

**A practical, research-informed handbook for people of all ages who want to benefit from AI while preserving their independent thinking, learning, creativity, health, relationships and personal agency.**

## [Open the interactive handbook](https://az9713.github.io/AI-personal-use-guardrails/)

The handbook is a self-contained, responsive, dark-mode website with 12 navigable sections. It covers 17 potential failure modes, 12 structural guardrails, a 25-point human–AI constitution, a monthly reflection instrument, scientific evidence and an optional research and engineering roadmap.

## Who is it for?

Children using age-appropriate tools with trusted adults, teenagers, adult learners, professionals, older adults, parents, caregivers and educators. The aim is not to discourage AI use, but to help people use it deliberately and retain the capabilities and values they choose to develop.

## Start here

- Form an independent judgment before asking AI about important questions.
- Distinguish tasks to delegate from skills to practice.
- Verify consequential claims against independent evidence.
- Keep human relationships, goals and health decisions grounded in real-world experience.
- Use reflection tools voluntarily; do not treat them as diagnostic tests.

## Privacy and limitations

The handbook has no external scripts, analytics, accounts or backend. Audit inputs remain in the page session unless explicitly exported. Keep exports private and never enter identifying or sensitive information. Proposed measurements and experiments are exploratory, not clinically validated; health information does not replace professional care. Minors should use age-appropriate tools with trusted adults and follow platform requirements.

The project includes a roadmap for a Personal AI Alignment Framework: risk modeling, capability retention benchmarks, adversarial evaluation, privacy-preserving tools and investigation of emerging risks. The roadmap is now implemented as reference software; empirical validation and production readiness are not established.

## Offline use

Download [index.html](./index.html) and open it in a browser. No installation or API key is required.

## v0.2 — Risk engineering pilot

- [Interactive risk and evaluation lab](https://az9713.github.io/AI-personal-use-guardrails/web/) (or open [web/index.html](web/index.html) offline).
- [Evolution roadmap](ROADMAP.md) · [Visual roadmap in handbook](https://az9713.github.io/AI-personal-use-guardrails/#roadmap) · [Implementation plan](IMPLEMENTATION-PLAN.md).
- [Risk registry](registry/risks.yaml) · [Evidence registry](registry/evidence.json) · [24 synthetic prompts](benchmarks/pilot.jsonl).
- [Charter](docs/charter.md) · [Threat model](docs/threat-model.md) · [Measurement protocol](docs/measurement-methodology.md) · [Release report](docs/release-v0.2.md).

Run dependency-free checks with `npm test`. For optional schema and browser checks: `npm install`, `node tests/schema.test.cjs`, `npx playwright install chromium`, `npm run test:browser`. The lab is self-contained and does not call any model. It is not a diagnostic instrument. GitHub Pages must be enabled separately if not already active.

Four draft [human capability exercise pairs](benchmarks/human-exercises.json) are available for familiarization. They are not difficulty-equated or validated.

## v1.0 research reference

**[Open the interactive research workbench](https://az9713.github.io/AI-personal-use-guardrails/web/research.html)** or open [web/research.html](web/research.html) offline. The original [handbook](index.html) and [risk lab](web/index.html) remain intact.

- [Capability benchmark](benchmarks/capability-bank.json) · [Research methods](docs/research-methods.md)
- [Evaluation and longitudinal protocol](experiments/protocol.md) · [Synthetic results](experiments/synthetic-report.json)
- [Policy middleware](docs/policy.md) · [Privacy architecture](docs/privacy-architecture.md) · [Formal workflow](formal/README.md)
- [Release status and exact verification limits](docs/release-v1.0.md)

`npm test` runs core and research checks. `npm run demo` reproduces synthetic calculations. No paid calls or real human experiments have been executed. The release is software infrastructure, not a validated diagnostic or scientific finding. Pages deployment may require repository configuration.
