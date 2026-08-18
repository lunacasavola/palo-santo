import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { findMockBusiness } from '../mocks/businesses.mock';
import { MockGameSnapshot } from '../models/ui-preview.models';

/**
 * Temporary UI session for Phase 2 navigation.
 * Replaced by GameStateService + persistence in later phases.
 */
@Injectable({ providedIn: 'root' })
export class UiSessionService {
  private readonly hasSavedGameSubject = new BehaviorSubject<boolean>(false);
  private readonly snapshotSubject = new BehaviorSubject<MockGameSnapshot | null>(
    null
  );

  readonly hasSavedGame$ = this.hasSavedGameSubject.asObservable();
  readonly snapshot$ = this.snapshotSubject.asObservable();

  get hasSavedGame(): boolean {
    return this.hasSavedGameSubject.value;
  }

  get snapshot(): MockGameSnapshot | null {
    return this.snapshotSubject.value;
  }

  startMockGame(businessId: string): MockGameSnapshot {
    const business = findMockBusiness(businessId);
    if (!business) {
      throw new Error(`Unknown business id: ${businessId}`);
    }

    const snapshot: MockGameSnapshot = {
      businessId: business.id,
      businessName: business.name,
      currentYear: 1,
      currentMonth: 1,
      capital: business.initialCapital,
      revenue: 0,
      expenses: Math.round(business.initialCapital * 0.08),
      profit: -Math.round(business.initialCapital * 0.08),
      customers: business.initialCustomers,
      reputation: business.initialReputation,
    };

    this.snapshotSubject.next(snapshot);
    this.hasSavedGameSubject.next(true);
    return snapshot;
  }

  clearSession(): void {
    this.snapshotSubject.next(null);
    this.hasSavedGameSubject.next(false);
  }
}
