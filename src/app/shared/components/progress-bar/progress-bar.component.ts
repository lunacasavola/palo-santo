import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.scss'],
  standalone: false,
})
export class ProgressBarComponent {
  @Input() value = 0;
  @Input() max = 100;
  @Input() label?: string;

  get percent(): number {
    if (this.max <= 0) {
      return 0;
    }
    return Math.max(0, Math.min(100, (this.value / this.max) * 100));
  }
}
