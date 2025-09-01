import { Component } from '@angular/core';

@Component({
  selector: 'login-component',
  template: 'login.html',
  styleUrl: 'login.scss',
})
export class Login {
  /* Your component code goes here */
  userInforMation: any = [];
  console.log('123',userInforMation)
}
