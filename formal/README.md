# Formal reference

The bounded TLA+ workflow models revision-specific review and tests, consent, synthetic classification, approval and independent assessment isolation. Publication is terminal in this model. Run the supplied config with TLC; not executed in this release. The analogous executable JavaScript exploration was run; it is not a proof about the TLA+ source or real implementation. No liveness guarantee is claimed; human consent and review may never arrive.

The intentionally broken variant removes the publication guard. CI must see a nonzero TLC result specifically naming the PublicationIntegrity invariant, not merely a tool or parse failure. CI uses the pinned TLC v1.7.4 release.
