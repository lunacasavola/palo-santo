import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-reputation-stars',
  templateUrl: './reputation-stars.component.html',
  styleUrls: ['./reputation-stars.component.scss'],
  standalone: false,
})
export class ReputationStarsComponent {
  @Input() value = 0;
  @Input() max = 5;
  @Input() compact = false;

  get stars(): Array<'full' | 'half' | 'empty'> {
    const clamped = Math.max(0, Math.min(this.max, this.value));
    return Array.from({ length: this.max }, (_, index) => {
      const threshold = index + 1;
      if (clamped >= threshold) {
        return 'full';
      }
      if (clamped >= threshold - 0.5) {
        return 'half';
      }
      return 'empty';
    });
  }
}
