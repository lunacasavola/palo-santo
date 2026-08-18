# Adding a business

Pending content model (Phase 3).

Planned approach:

1. Add a `BusinessDefinition` entry in domain/content configuration (id, name, description, initial capital, customers, reputation, costs, employees, equipment, investments, events, modifiers).
2. Place images under `src/assets/images/businesses/<folder>/`.
3. Reference assets through `ASSET_PATHS` / `businessImagePath()` — do not hardcode repeated paths in components.
4. Extend selection UI data source only; avoid business-specific `if` branches in presentation.
