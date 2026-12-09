# Threat model and evidence policy

The baseline registry encodes the 17 failure modes from the handbook. Categories are extensible (COG, EPI, CRE, PSY, VAL, SOC, BEH, HLT, PRV, SYS); not every category has an initial item. Each entry records definition, mechanism, leading/lagging indicators, mitigation, verifier, latency, severity, observability, reversibility, alternative explanations and evidence links.

- supported_context: evidence directly supports a bounded mechanism/outcome; no general long-term claim.
- related: evidence motivates a hypothesis but does not directly establish the proposed failure mode.
- hypothesis: no supporting study registered; investigate, not diagnose.

Indicators are prompts for independent review, not thresholds or individual predictions. Do not assign invented probabilities or numerical severity. Review false positives, base rates, autonomy and accessibility. Correlated models are not independent confirmation. Avoid reinforcing reassurance seeking; health guidance stays grounded in qualified clinical care. Never use the lab to classify individuals.

Privacy threats: accidental sharing, persistent profiling, overbroad export and publishing private records. Mitigations: no accounts, server, storage, fetch, telemetry or external scripts; use an explicit allowlisted export and user-controlled clear. Public files are synthetic. This design does not prevent browser extensions, operating-system retention, or user disclosure elsewhere.
