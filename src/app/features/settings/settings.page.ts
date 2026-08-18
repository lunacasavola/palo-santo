import { Component } from '@angular/core';
import { APP_ROUTES } from '../../core/constants/routes.constants';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false,
})
export class SettingsPage {
  readonly homeLink = `/${APP_ROUTES.home}`;
}
