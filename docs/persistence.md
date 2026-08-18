# Persistence

## MVP

Local-only storage behind a `GameRepository` interface:

- `saveGame(gameState)`
- `loadGame(gameId)`
- `getCurrentGame()`
- `deleteGame(gameId)`

Initial implementation: `LocalGameRepository` (Capacitor Preferences / local storage — decided in Phase 5).

Components must not read/write JSON directly.

## Future .NET API

Swap the repository implementation for `ApiGameRepository` using Angular `HttpClient` against an ASP.NET Core REST API + SQL Server.

No Node/Express, Firebase or Supabase backend is planned.
