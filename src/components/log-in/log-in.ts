import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-log-in',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './log-in.html',
  styleUrl: './log-in.css',
})
export class LogInComponent {
  loginData = { email: '', password: '' };
  errorMessage: string = '';

  constructor(
    private userService: UserService,
    private router: Router,
  ) {}

  onLogin() {
    this.errorMessage = '';

    this.userService.getAllUsers().subscribe({
      next: (users: any[]) => {
        const userExists = users.find(
          (u) => u.email === this.loginData.email && u.password === this.loginData.password,
        );

        if (userExists) {
          this.userService.setLoggedIn(userExists);
          this.router.navigate(['/products']);
        } else {
          this.errorMessage = 'Invalid email or password! ';
        }
      },
      error: (err: any) => {
        this.errorMessage = 'Something went wrong. Please try again later! ';
      },
    });
  }
}
