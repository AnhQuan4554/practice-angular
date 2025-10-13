import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserInterface } from '../../../types/user';

@Component({
  selector: 'add-user-modal',
  templateUrl: './add-user-modal.component.html',
  styleUrls: ['./add-user-modal.component.scss'],
  imports: [FormsModule, CommonModule],
  standalone: true,
})
export class AddUserModalComponent {
  user: UserInterface = { name: '', email: '', phone: '', password: '', id: '', imgUrl: '' };

  @Output() close = new EventEmitter<void>();
  @Output() addUser = new EventEmitter<UserInterface>();

  handleSubmit(form: NgForm) {
    if (form.valid) {
      this.addUser.emit(this.user);
      this.handleClose();
    } else {
      form.control.markAllAsTouched();
    }
  }

  handleOpen() {
    console.log('Open modal');
  }

  handleClose() {
    this.close.emit();
  }
}
