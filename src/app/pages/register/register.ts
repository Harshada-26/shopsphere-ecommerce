import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent {
  fullName = '';
  email = '';
  phone = '';
  address = '';
  city = '';
  state = '';
  pincode = '';
  password = '';
  confirmPassword = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  register() {
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match');
      const users = JSON.parse(localStorage.getItem('users') || '[]');

      users.push({
        fullName: this.fullName,
        email: this.email,
        phone: this.phone,
      });

      localStorage.setItem('users', JSON.stringify(users));
      return;
    }

    this.authService
      .register(this.email, this.password)
      .then(() => {
        alert('Registration Successful');

        this.router.navigate(['/login']);
      })
      .catch((error) => {
        alert(error.message);
      });
  }
}
