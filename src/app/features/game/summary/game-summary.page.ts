import { Component, OnInit, inject } from '@angular/core';
import { UiSessionService } from '../../../core/services/ui-session.service';
import { MockGameSnapshot } from '../../../core/models/ui-preview.models';
import { APP_META } from '../../../core/constants/app.constants';

@Component({
  selector: 'app-game-summary',
  templateUrl: './game-summary.page.html',
  styleUrls: ['./game-summary.page.scss'],
  standalone: false,
})
export class GameSummaryPage implements OnInit {
  private readonly session = inject(UiSessionService);

  snapshot: MockGameSnapshot | null = null;
  readonly maxYears = APP_META.maxGameYears;

  ngOnInit(): void {
    this.snapshot = this.session.snapshot;
  }
}
