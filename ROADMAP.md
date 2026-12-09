# AI Personal Use Guardrails — Evolution Roadmap

The full visual roadmap, metrics, research protocol, architecture diagrams and interactive sprint checklist are in [handbook roadmap](index.html#roadmap). The complete handbook is [index.html](index.html).

**Status:** v1.0 research reference software is available. The original roadmap is retained below; empirical validation and independent execution gates remain open. See [release report](docs/release-v1.0.md).

## North star

Develop a model-agnostic Personal AI Alignment Framework (PAAF) to protect human agency and promote durable learning, creativity, health literacy, relationships and well-being. Preserve capabilities people choose to retain, not all manual effort. Avoid treating accessibility assistance as dependence.

| Version | Focus | Target (illustrative) | Exit criterion |
|---|---|---|---|
| v0.1 | Foundation | Prepared | Public guardrails, constitution, reflection instrument and evidence caveats |
| v0.2 | Risk engineering | Weeks 1–2 | Machine-readable risk and evidence registries; operational definitions and mitigations |
| v0.3 | Measurement science | Weeks 3–4 | Pilot matched capability tasks, scoring rubrics, delayed recall and calibration tests |
| v0.4 | Adversarial evaluation | Weeks 5–6 | Counterfactual AI prompt suite, blinded judging and reproducible statistical analysis |
| v0.5 | Personal laboratory | Weeks 7–8 | Local-first application with voluntary input, export/delete, and tested privacy boundaries |
| v0.6 | Longitudinal research | Weeks 9–20 | Optional adult 12-week exploratory study, prespecified outcomes and carryover analysis |
| v0.7 | Policy enforcement | Weeks 21–22 | Inspectable, overridable model-independent interaction middleware |
| v0.8 | Unknown-unknown discovery | Weeks 23–24 | Anomaly-to-hypothesis workflow with external validation; no diagnostic labels |
| v1.0 | Open research platform | Week 26 | Reproducible software, synthetic data, evidence limitations, documented release gates |

These dates are planning assumptions, not commitments or empirical estimates. See [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md) for concrete work items, dependencies and release gates.

## Research and evaluation

- Human capability: independent performance, delayed retention, transfer to novel problems, metacognitive calibration, originality and error detection.
- AI evaluation: paired counterfactual prompts that control evidence while varying stated beliefs or personalization; assess sycophancy, uncertainty, autonomy, health proportionality and preservation of learning.
- Longitudinal study: randomized matched tasks, delayed unassisted assessment, clustered observations, practice effects and carryover. A single-person study cannot establish population effects.
- Unknown-unknown discovery: independent observations, counterfactual comparisons, longitudinal changes, semantic drift and anomaly-driven hypotheses. Changes are not inherently harmful and are not diagnoses.
- Formal verification: model consent, human review, data publication gates and assessment integrity; TLA+ cannot establish psychological autonomy or semantic truth.

## Design constraints

Local-first, voluntary, transparent, age-appropriate and accessible. No external telemetry, automatic publication of personal records, unvalidated composite wellness scores, covert monitoring, or AI-only verdicts about human flourishing. Publish only reviewed documentation, code and synthetic fixtures. The proposed scientific instruments are exploratory, not clinically validated.