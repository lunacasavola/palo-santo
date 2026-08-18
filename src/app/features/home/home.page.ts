import { Component, inject } from '@angular/core';
import { APP_META } from '../../core/constants/app.constants';
import { APP_ROUTES } from '../../core/constants/routes.constants';
import { UiSessionService } from '../../core/services/ui-session.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  readonly session = inject(UiSessionService);
  readonly appName = APP_META.name;
  readonly tagline = APP_META.tagline;
  readonly routes = {
    businessSelection: `/${APP_ROUTES.businessSelection}`,
    gameSummary: `/${APP_ROUTES.gameSummary}`,
    settings: `/${APP_ROUTES.settings}`,
    achievements: `/${APP_ROUTES.achievements}`,
  };
}
