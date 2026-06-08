import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email = '';
  password = '';

  login() {

    if (!this.email || !this.password) {

      alert('Please fill all fields');
      return;

    }

    alert('Login Successful');

  }
  showPassword = false;

}
