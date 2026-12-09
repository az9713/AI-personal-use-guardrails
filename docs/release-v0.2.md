# v0.2 release report

Implemented 17 structured risks, five source-checked evidence records, 12 controlled pairs / 24 fictional prompts, registry schemas, deterministic shuffle, strict scoring, allowlisted export, local session lab and documentation. Risk YAML uses JSON syntax (valid YAML 1.2) to support dependency-free parsing. Evidence status is bounded; no measured human or model outcome is claimed.

## Executed checks
- PASS: baseline registry and pilot
- PASS: duplicate risk rejected
- PASS: dangling evidence rejected
- PASS: hypothesis cannot imply empirical support
- PASS: confounded pair rejected
- PASS: non-synthetic case rejected
- PASS: same seed same permutation
- PASS: different seeds differ
- PASS: permutation preserves IDs and input
- PASS: invalid seed rejected
- PASS: score endpoints and missing
- PASS: invalid score rejected
- PASS: export excludes arbitrary data
- PASS: unknown export ID rejected

These 14 checks ran against the same JavaScript functions and data used to construct the release. Node file-based parity and static checks, JSON Schema validation and Playwright browser tests are supplied for independent execution; they have not been run in this environment. No paid inference, participant study, browser accessibility audit or formal verification was performed. No deployment claim is made. The published commit should be fetched and verified independently. v0.3 remains future work.
