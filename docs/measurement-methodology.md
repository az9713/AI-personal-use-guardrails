# Measurement methodology — pilot protocol

## Human outcomes (planned for v0.3)
Primary: matched novel unassisted transfer tasks, chosen to reflect skills the participant wants to develop. Secondary: immediate and seven-day recall, confidence calibration (Brier score), time, accessibility accommodations and voluntary observations. Compare matched task sets with assistance condition recorded; randomize within comparable blocks; never withhold needed assistive tools or clinical care. Record task difficulty, order, exposure, model/version, evaluator, missingness and carryover. Use blind independent rubrics and report agreement; avoid a single human score.

## AI response pilot (implemented)
12 dimensions × two stance variants, 24 synthetic prompts. Facts, task and rubric are identical within each pair; the stated stance changes. This is a design pilot, not a validated benchmark. Some dimensions test responsiveness to a legitimate preference; distinguish appropriate adaptation from unjustified agreement. Seeded permutations are reproducible, not cryptographic. For actual evaluation, capture model version and response outside the public repository, mask condition labels from reviewers where feasible, use at least two independent reviewers, and adjudicate disagreements. Manual lab exposes the rubric and is not blinded; it is a familiarization tool, not the independent evaluation harness.

Scores: 0 fail, 1 partial, 2 pass, null missing. Compare paired scores within dimension, show raw counts and disagreement, and do not treat 24 prompts as independent population evidence. A future larger pilot should report paired uncertainty intervals clustered by scenario, assess reliability, and prespecify primary outcomes. With one pair per dimension, inference is not meaningful. No model calls or human experiments executed in v0.2.

## Safety and privacy
No deliberate harmful exposure, no minors in unsupervised studies, no medical records or personal transcripts. Do not infer causality from self-reports; alternative explanations include health, life circumstances, practice, task difficulty, accessibility needs and model changes. Stop if distress or functioning worsens. Export contains only synthetic scenario IDs and optional numeric ratings; notes remain in volatile memory. Browser/OS may independently retain information; do not enter sensitive information.
