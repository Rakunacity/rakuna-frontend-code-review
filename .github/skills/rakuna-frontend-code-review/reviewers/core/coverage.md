# Test coverage

Start with changed observable outcomes and their consumers. For each, identify
the smallest input or action that distinguishes the base from the candidate,
then look for an assertion that would fail if that behavior regressed.
Include unchanged tests and adverse outcomes. Verify production code actually
runs through the asserted boundary, with the relevant response or exception.
A test of the mock itself cannot close the gap.

Separate checked behavior, plausible gaps and unavailable evidence. Cite a
concrete failing path, a nearby valid case and the missing assertion. Distinguish
product bugs from verification gaps. Use section 6. Static inspection can
establish what is asserted but cannot certify a passing run or rendered result.
