import { Component, OnInit, inject } from '@angular/core';
import { UiSessionService } from '../../../core/services/ui-session.service';
import { MockGameSnapshot } from '../../../core/models/ui-preview.models';

@Component({
  selector: 'app-game-clients',
  templateUrl: './game-clients.page.html',
  styleUrls: ['./game-clients.page.scss'],
  standalone: false,
})
export class GameClientsPage implements OnInit {
  private readonly session = inject(UiSessionService);

  snapshot: MockGameSnapshot | null = null;

  ngOnInit(): void {
    this.snapshot = this.session.snapshot;
  }
}
