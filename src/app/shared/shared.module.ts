import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { ArsMoneyPipe } from './pipes/ars-money.pipe';
import { BusinessCardComponent } from './components/business-card/business-card.component';
import { StatCardComponent } from './components/stat-card/stat-card.component';
import { MoneyDisplayComponent } from './components/money-display/money-display.component';
import { ReputationStarsComponent } from './components/reputation-stars/reputation-stars.component';
import { ProgressBarComponent } from './components/progress-bar/progress-bar.component';
import { PsButtonComponent } from './components/ps-button/ps-button.component';
import { BottomNavigationComponent } from './components/bottom-navigation/bottom-navigation.component';

const SHARED_DECLARATIONS = [
  ArsMoneyPipe,
  BusinessCardComponent,
  StatCardComponent,
  MoneyDisplayComponent,
  ReputationStarsComponent,
  ProgressBarComponent,
  PsButtonComponent,
  BottomNavigationComponent,
];

@NgModule({
  imports: [CommonModule, RouterModule, IonicModule],
  declarations: SHARED_DECLARATIONS,
  exports: SHARED_DECLARATIONS,
})
export class SharedModule {}
