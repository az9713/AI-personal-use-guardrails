---- MODULE GuardrailWorkflow ----
EXTENDS Naturals, Integers
VARIABLES revision, reviewed, tested, consent, synthetic, approved, published, independent, assisted
vars == <<revision, reviewed, tested, consent, synthetic, approved, published, independent, assisted>>
Init == /\ revision = 0 /\ reviewed = -1 /\ tested = -1
        /\ consent = FALSE /\ synthetic = TRUE /\ approved = FALSE
        /\ published = FALSE /\ independent = FALSE /\ assisted = FALSE
Ready == consent /\ synthetic /\ reviewed = revision /\ tested = revision /\ approved
Edit == /\ revision < 2 /\ revision' = revision + 1 /\ approved' = FALSE
        /\ UNCHANGED <<reviewed, tested, consent, synthetic, published, independent, assisted>>
Consent == /\ consent' \in BOOLEAN /\ UNCHANGED <<revision, reviewed, tested, synthetic, approved, published, independent, assisted>>
Classify == /\ synthetic' \in BOOLEAN /\ approved' = FALSE /\ UNCHANGED <<revision, reviewed, tested, consent, published, independent, assisted>>
Review == /\ reviewed' = revision /\ approved' = FALSE /\ UNCHANGED <<revision, tested, consent, synthetic, published, independent, assisted>>
Test == /\ tested' = revision /\ approved' = FALSE /\ UNCHANGED <<revision, reviewed, consent, synthetic, published, independent, assisted>>
Approve == /\ reviewed = revision /\ tested = revision /\ synthetic /\ consent /\ approved' = TRUE
           /\ UNCHANGED <<revision, reviewed, tested, consent, synthetic, published, independent, assisted>>
Publish == /\ Ready /\ published' = TRUE /\ UNCHANGED <<revision, reviewed, tested, consent, synthetic, approved, independent, assisted>>
Independent == /\ independent' = TRUE /\ assisted' = FALSE /\ UNCHANGED <<revision, reviewed, tested, consent, synthetic, approved, published>>
EndAttempt == /\ independent' = FALSE /\ assisted' = FALSE /\ UNCHANGED <<revision, reviewed, tested, consent, synthetic, approved, published>>
Assist == /\ ~independent /\ assisted' = TRUE /\ UNCHANGED <<revision, reviewed, tested, consent, synthetic, approved, published, independent>>
Next == /\ ~published /\ (Edit \/ Consent \/ Classify \/ Review \/ Test \/ Approve \/ Publish \/ Independent \/ EndAttempt \/ Assist)
Spec == Init /\ [][Next]_vars
PublicationIntegrity == published => Ready
AssessmentIntegrity == ~(independent /\ assisted)
TypeOK == /\ revision \in 0..2 /\ reviewed \in -1..2 /\ tested \in -1..2
          /\ consent \in BOOLEAN /\ synthetic \in BOOLEAN /\ approved \in BOOLEAN
          /\ published \in BOOLEAN /\ independent \in BOOLEAN /\ assisted \in BOOLEAN
====
