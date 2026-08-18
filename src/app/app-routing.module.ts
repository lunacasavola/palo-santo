import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { APP_ROUTES } from './core/constants/routes.constants';

const routes: Routes = [
  {
    path: APP_ROUTES.home,
    loadChildren: () =>
      import('./features/home/home.module').then((m) => m.HomePageModule),
  },
  {
    path: APP_ROUTES.businessSelection,
    loadChildren: () =>
      import('./features/business-selection/business-selection.module').then(
        (m) => m.BusinessSelectionPageModule
      ),
  },
  {
    path: APP_ROUTES.game,
    loadChildren: () =>
      import('./features/game/game.module').then((m) => m.GamePageModule),
  },
  {
    path: APP_ROUTES.settings,
    loadChildren: () =>
      import('./features/settings/settings.module').then((m) => m.SettingsPageModule),
  },
  {
    path: APP_ROUTES.achievements,
    loadChildren: () =>
      import('./features/achievements/achievements.module').then(
        (m) => m.AchievementsPageModule
      ),
  },
  {
    path: '',
    redirectTo: APP_ROUTES.home,
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: APP_ROUTES.home,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
