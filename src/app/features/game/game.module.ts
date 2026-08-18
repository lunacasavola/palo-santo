import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { GamePage } from './game.page';
import { GameSummaryPage } from './summary/game-summary.page';
import { GameFinancesPage } from './finances/game-finances.page';
import { GameClientsPage } from './clients/game-clients.page';
import { GameObjectivesPage } from './objectives/game-objectives.page';
import { GameHistoryPage } from './history/game-history.page';

const routes: Routes = [
  {
    path: '',
    component: GamePage,
    children: [
      { path: 'summary', component: GameSummaryPage },
      { path: 'finances', component: GameFinancesPage },
      { path: 'clients', component: GameClientsPage },
      { path: 'objectives', component: GameObjectivesPage },
      { path: 'history', component: GameHistoryPage },
      { path: '', redirectTo: 'summary', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, RouterModule.forChild(routes)],
  declarations: [
    GamePage,
    GameSummaryPage,
    GameFinancesPage,
    GameClientsPage,
    GameObjectivesPage,
    GameHistoryPage,
  ],
})
export class GamePageModule {}
