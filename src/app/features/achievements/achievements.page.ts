import { Component } from '@angular/core';
import { APP_ROUTES } from '../../core/constants/routes.constants';

@Component({
  selector: 'app-achievements',
  templateUrl: './achievements.page.html',
  styleUrls: ['./achievements.page.scss'],
  standalone: false,
})
export class AchievementsPage {
  readonly homeLink = `/${APP_ROUTES.home}`;
}
