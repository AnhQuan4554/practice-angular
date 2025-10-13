import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { UserInterface } from '../../../types/user';

@Component({
  selector: 'edit-user-modal',
  templateUrl: './edit-user-modal.component.html',
  styleUrls: ['./edit-user-modal.component.scss'],
  imports: [FormsModule, CommonModule],
  standalone: true,
})
export class EditUserModalComponent {
  @Input() user: UserInterface = {
    name: '',
    email: '',
    phone: '',
    password: '',
    imgUrl: '',
    id: '',
  };
  @Output() close = new EventEmitter<void>();
  @Output() editUser = new EventEmitter<UserInterface>();

  handleSubmit(form: NgForm) {
    if (form.valid) {
      this.editUser.emit(this.user);
      this.handleClose();
    } else {
      form.control.markAllAsTouched();
    }
  }

  handleClose() {
    this.close.emit();
  }
}
