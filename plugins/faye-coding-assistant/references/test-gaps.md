# Classifying test gaps

Name the behavior at risk and the failure that could escape detection. Check what the assertions, observed results or a reproducible manual check actually establish for that path. A missing test file or an unrun command alone does not determine severity.

- **blocking** — Required behavior or protection against a material regression lacks credible evidence. Identify the smallest check that could establish it.
- **recommended** — Evidence supports acceptance, but a specific additional check would materially improve confidence. Explain what it would catch.
- **informational** — A limitation matters to interpreting the evidence, yet no further action is warranted. State what remains unknown and why it does not affect acceptance.

Omit the classification when there is no material gap. A proposed check supplies no evidence until run. Classification never grants permission to run checks or edit files.
