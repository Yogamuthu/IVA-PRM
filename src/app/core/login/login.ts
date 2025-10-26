import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  
  constructor(private router: Router) {}


  loginData = {
    email: '',
    password: '',
  };

  message: string = '';

  onSubmit() {
    // Basic manual validation (optional since we already use ngModel validators)
    if (!this.loginData.email || !this.loginData.password) {
      this.message = 'Please enter all fields.';
      return;
    }

    if (!this.validateEmail(this.loginData.email)) {
      this.message = 'Invalid email format.';
      return;
    }

    // Simulate login success
    if (this.loginData.email === 'test@example.com' && this.loginData.password === '123456') {
      this.message = 'Login successful!';
       localStorage.setItem('isLoggedIn', 'true');
       localStorage.setItem('role', 'admin');

      console.log('User logged in:', "loggedin succesfully");
      this.router.navigate(['dashboard']);
        

    } else {
      this.message = 'Invalid credentials.';
    }
  }

  validateEmail(email: string): boolean {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }
}
