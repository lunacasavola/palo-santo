# Architecture

## Goals

- Keep UI, game rules, persistence, models, content and economic calculations separated.
- Allow replacing local persistence with an ASP.NET Core REST API without rewriting screens or the simulation core.
- Prefer configuration/data-driven content for businesses, events, decisions and endings.

## Layers

### Presentation (`features/`, `shared/`)

Angular/Ionic pages and reusable UI. Components should orchestrate user interaction and bind to application services. They must not embed business rules such as `if (business === 'carpentry')`.

### Domain (`domain/`)

Pure game models and rules:

- `GameState`
- business / event / decision / effect definitions
- simulation helpers

No Angular DI requirement for pure functions; no HTTP; no storage.

### Application (`application/`)

Use-cases and application services that coordinate domain logic (start game, advance period, apply decision, check achievements).

### Infrastructure (`infrastructure/`)

Adapters:

- `LocalGameRepository` (MVP)
- future `ApiGameRepository` using `HttpClient`

Presentation depends on repository interfaces, not concrete storage.

## Routing

Canonical paths live in `src/app/core/constants/routes.constants.ts`.

Phase 1 registers only `/home`. Remaining routes are declared as constants and will be wired as features are built.

## State

A single source of truth for the active run will live behind a `GameStateService` (or equivalent) in later phases. NgRx is not introduced unless complexity justifies it.

## Persistence strategy

```
Feature → Application service → GameRepository (interface) → Local / API implementation
```

DTOs should stay close to domain models so a future .NET API can map cleanly.

## Theming

Brand tokens are defined in `src/theme/variables.scss` (`--palo-*`) and mapped to Ionic CSS variables.

## Testing priority

1. Domain calculations and simulation
2. Persistence adapters
3. Critical application flows
4. Light UI smoke tests
