import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../components/card/card.component';
import { UserInterface } from '../../types/user';

@Component({
  selector: 'home-page',
  templateUrl: 'home.html',
  styleUrl: 'home.scss',
  imports: [FormsModule, CommonModule, CardComponent],
  standalone: true,
})
export class HomePage {
  /* Your component code goes here */
  user: UserInterface = {
    email: '321',
    name: 'Quan Nguyen',
    password: '123',
    phone: '9999',
  };

  onOpen(user: UserInterface) {
    alert('123');
  }
  onEdit(user: UserInterface) {
    console.log('edit++++++++++++++++');
  }
}
