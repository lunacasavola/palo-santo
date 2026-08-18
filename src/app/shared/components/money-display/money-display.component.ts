import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-money-display',
  templateUrl: './money-display.component.html',
  styleUrls: ['./money-display.component.scss'],
  standalone: false,
})
export class MoneyDisplayComponent {
  @Input({ required: true }) amount!: number;
  @Input() label?: string;
  @Input() tone: 'default' | 'positive' | 'negative' = 'default';
}
