import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  standalone: true,
  imports: [FormsModule, CommonModule],
})
export class ButtonComponent {
  // Component logic goes here
  type: 'primary' | 'secondary' | 'danger' = 'primary';

  @Input() set buttonType(value: 'primary' | 'secondary' | 'danger') {
    this.type = value;
  }

  @Output() handleClick = new EventEmitter<void>();

  onClick() {
    this.handleClick.emit();
  }
}
