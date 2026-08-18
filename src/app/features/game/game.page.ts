import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { APP_ROUTES } from '../../core/constants/routes.constants';
import { UiSessionService } from '../../core/services/ui-session.service';
import { MockGameSnapshot } from '../../core/models/ui-preview.models';

@Component({
  selector: 'app-game',
  templateUrl: './game.page.html',
  styleUrls: ['./game.page.scss'],
  standalone: false,
})
export class GamePage implements OnInit {
  private readonly session = inject(UiSessionService);
  private readonly router = inject(Router);

  snapshot: MockGameSnapshot | null = null;
  readonly homeLink = `/${APP_ROUTES.home}`;

  ngOnInit(): void {
    this.snapshot = this.session.snapshot;
    if (!this.snapshot) {
      void this.router.navigateByUrl(this.homeLink);
    }
  }
}
