import { Component, OnInit, inject } from '@angular/core';
import { UiSessionService } from '../../../core/services/ui-session.service';
import { MockGameSnapshot } from '../../../core/models/ui-preview.models';

@Component({
  selector: 'app-game-finances',
  templateUrl: './game-finances.page.html',
  styleUrls: ['./game-finances.page.scss'],
  standalone: false,
})
export class GameFinancesPage implements OnInit {
  private readonly session = inject(UiSessionService);

  snapshot: MockGameSnapshot | null = null;

  /** Simple mock bars for Phase 2 chart placeholder. */
  readonly monthlyFlow = [
    { label: 'Ene', income: 40, expense: 55 },
    { label: 'Feb', income: 48, expense: 50 },
    { label: 'Mar', income: 52, expense: 47 },
    { label: 'Abr', income: 45, expense: 60 },
    { label: 'May', income: 58, expense: 49 },
    { label: 'Jun', income: 63, expense: 51 },
  ];

  ngOnInit(): void {
    this.snapshot = this.session.snapshot;
  }
}
