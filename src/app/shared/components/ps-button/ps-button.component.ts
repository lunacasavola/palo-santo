import { Component, EventEmitter, Input, Output } from '@angular/core';

export type PsButtonVariant = 'primary' | 'secondary' | 'ghost';

@Component({
  selector: 'app-ps-button',
  templateUrl: './ps-button.component.html',
  styleUrls: ['./ps-button.component.scss'],
  standalone: false,
})
export class PsButtonComponent {
  @Input() variant: PsButtonVariant = 'primary';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
  @Input() expand: 'block' | undefined = 'block';
  @Input() routerLink?: string | string[];
  @Output() readonly pressed = new EventEmitter<void>();

  onPress(event: Event): void {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.pressed.emit();
  }
}
