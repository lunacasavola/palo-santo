/**
 * Application route paths.
 * Feature pages will be wired in later phases; paths are defined here to avoid
 * hardcoding route strings across the app.
 */
export const APP_ROUTES = {
  home: 'home',
  newGame: 'new-game',
  businessSelection: 'business-selection',
  game: 'game',
  gameSummary: 'game/summary',
  gameFinances: 'game/finances',
  gameClients: 'game/clients',
  gameObjectives: 'game/objectives',
  gameHistory: 'game/history',
  gameEvent: 'game/event',
  gameResults: 'game/results',
  gameFinal: 'game/final',
  settings: 'settings',
  achievements: 'achievements',
} as const;

export type AppRouteKey = keyof typeof APP_ROUTES;
