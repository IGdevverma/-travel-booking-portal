import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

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
  showPassword = false;
  isLoading: boolean = false;

  constructor(private router: Router) { }

  togglePasswordVisibility() {

    this.showPassword = !this.showPassword;

  }

  login() {




    if (!this.email || !this.password) {

      alert('Please fill all fields');

      return;

    }

    this.isLoading = true;

    setTimeout(() => {

      this.isLoading = false;

      alert('Login Successful');

      this.router.navigate(['/']);

    }, 1500);

  }



}
