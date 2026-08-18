# Adding events

Pending event system (Phase 3–4).

Planned approach:

1. Define an `EventDefinition` with title, description, schedule, affected businesses, choices and conditions.
2. Attach `DecisionOption` entries with immediate and/or deferred `GameEffect` payloads.
3. Keep triggering and resolution inside the simulation engine / application services — never in page templates.
