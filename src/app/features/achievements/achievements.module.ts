import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { AchievementsPage } from './achievements.page';

const routes: Routes = [{ path: '', component: AchievementsPage }];

@NgModule({
  imports: [CommonModule, IonicModule, RouterModule.forChild(routes)],
  declarations: [AchievementsPage],
})
export class AchievementsPageModule {}
