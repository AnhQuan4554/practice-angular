import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../components/card/card.component';
import { UserInterface } from '../../types/user';
import { AddUserModalComponent } from '../../components/modal/add-user-modal/add-user-modal.component';
import { EditUserModalComponent } from '../../components/modal/edit-user-modal/edit-user-modal.component';

@Component({
  selector: 'home-page',
  templateUrl: 'home.html',
  styleUrl: 'home.scss',
  imports: [
    FormsModule,
    CommonModule,
    CardComponent,
    AddUserModalComponent,
    EditUserModalComponent,
  ],
  standalone: true,
})
export class HomePage {
  showAddUserModal = false;
  showEditUserModal = false;

  /* Your component code goes here */
  users: UserInterface[] = [
    {
      id: '1',
      email: '321',
      name: 'Quan Nguyen',
      password: '123',
      phone: '9999',
      imgUrl:
        'https://www.orchid-florist.com/uploads/blog-thumbnail/423ff92f12c17e99b8f184d69a733636045f7648.jpg',
    },
  ];

  userEdit: UserInterface = {
    id: '',
    email: '',
    name: '',
    password: '',
    phone: '',
    imgUrl: '',
  };

  handleAddUser(newUser: UserInterface) {
    console.log('New user added:', newUser);
    this.users.push(newUser);
    this.closeAddUserModal();
  }

  openAddUserModal() {
    this.showAddUserModal = true;
  }
  closeAddUserModal() {
    this.showAddUserModal = false;
  }
  openEditUserModal(user: UserInterface) {
    this.userEdit = { ...user };
    this.showEditUserModal = true;
  }

  closeEditUserModal() {
    this.showEditUserModal = false;
  }

  openDetailModal(user: UserInterface) {
    this.showEditUserModal = true;
  }

  handleEditUser(user: UserInterface) {
    console.log('user after click edit+++', user);
    const index = this.users.findIndex((u) => u.id === user.id);
    console.log('index++', index);
    if (index !== -1) {
      this.users[index] = user;
    }
    this.closeEditUserModal();
  }
}
