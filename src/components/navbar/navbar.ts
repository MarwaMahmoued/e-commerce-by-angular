import { Component, inject, computed } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router'; 
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private router = inject(Router);
  public userService = inject(UserService);
  public cartService = inject(CartService);

  isDarkMode = false;

  // UI state signals derived from UserService
  isLoggedIn = this.userService.isLoggedIn;
  isAdmin = this.userService.isAdmin;
  totalCartCount = this.cartService.totalCartCount;
  userName = computed(() => this.userService.currentUser()?.fullName || 'Guest');

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark', this.isDarkMode);
  }

  get themeLabel() {
    return this.isDarkMode ? 'Light Mode' : 'Dark Mode';
  }

  logout() {
    this.userService.logout();
    this.router.navigate(['/login']); 
  }
}