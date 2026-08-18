import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BusinessPreview } from '../../../core/models/ui-preview.models';

@Component({
  selector: 'app-business-card',
  templateUrl: './business-card.component.html',
  styleUrls: ['./business-card.component.scss'],
  standalone: false,
})
export class BusinessCardComponent {
  @Input({ required: true }) business!: BusinessPreview;
  @Input() selected = false;
  @Output() readonly selectBusiness = new EventEmitter<string>();

  onSelect(): void {
    this.selectBusiness.emit(this.business.id);
  }
}
