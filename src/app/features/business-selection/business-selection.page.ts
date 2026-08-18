import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MOCK_BUSINESSES } from '../../core/mocks/businesses.mock';
import { APP_ROUTES } from '../../core/constants/routes.constants';
import { UiSessionService } from '../../core/services/ui-session.service';
import { BusinessPreview } from '../../core/models/ui-preview.models';

@Component({
  selector: 'app-business-selection',
  templateUrl: './business-selection.page.html',
  styleUrls: ['./business-selection.page.scss'],
  standalone: false,
})
export class BusinessSelectionPage {
  private readonly session = inject(UiSessionService);
  private readonly router = inject(Router);

  readonly businesses: readonly BusinessPreview[] = MOCK_BUSINESSES;
  readonly homeLink = `/${APP_ROUTES.home}`;
  selectedBusinessId: string | null = null;

  get selectedBusiness(): BusinessPreview | undefined {
    return this.businesses.find((item) => item.id === this.selectedBusinessId);
  }

  onSelect(businessId: string): void {
    this.selectedBusinessId = businessId;
  }

  continueWithSelection(): void {
    if (!this.selectedBusinessId) {
      return;
    }

    this.session.startMockGame(this.selectedBusinessId);
    void this.router.navigateByUrl(`/${APP_ROUTES.gameSummary}`);
  }
}
