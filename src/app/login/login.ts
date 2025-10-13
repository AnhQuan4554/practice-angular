import { Component } from '@angular/core';
import { UserInterface } from '../types/user';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'login-component',
  templateUrl: 'login.html',
  styleUrl: 'login.scss',
  imports: [FormsModule, CommonModule],
  standalone: true,
})
export class Login {
  /* Your component code goes here */
  userInforMation: UserInterface = { email: '', name: '', phone: '', password: '', id: '' };
  constructor() {
    console.log('first', this.userInforMation);
  }
  handleSubmit(form: NgForm) {
    form.control.markAllAsTouched();
    console.log('valid', form.valid);
    console.log('form Value==>', form.value);
  }
}
