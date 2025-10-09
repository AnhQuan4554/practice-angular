import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
})
export class CardComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() imageSrc?: string;
  @Input() clickable = false;
  @Input() elevation = 1;
  @Input() customClass = '';

  @Output() action = new EventEmitter<void>();

  onCardClick() {
    if (this.clickable) {
      this.action.emit();
    }
  }
}
