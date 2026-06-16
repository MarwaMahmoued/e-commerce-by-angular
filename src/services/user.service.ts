import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:3000/users';
  private readonly authKey = 'isLoggedIn';
  private readonly userKey = 'currentUser';

  // Signals for state management
  currentUser = signal<any | null>(this.getUserFromStorage());
  isLoggedIn = computed(() => !!this.currentUser());
  userRole = computed(() => this.currentUser()?.role || 'guest');
  isAdmin = computed(() => this.userRole() === 'admin');

  constructor(private http: HttpClient) {}

  private getUserFromStorage(): any | null {
    const userJson = localStorage.getItem(this.userKey);
    return userJson ? JSON.parse(userJson) : null;
  }

  registerUser(user: any): Observable<any> {
    return this.http.post(this.apiUrl, { ...user, role: 'user' });
  }

  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  setLoggedIn(user: any): void {
    localStorage.setItem(this.authKey, 'true');
    localStorage.setItem(this.userKey, JSON.stringify(user));
    this.currentUser.set(user);
  }

  logout(): void {
    localStorage.removeItem(this.authKey);
    localStorage.removeItem(this.userKey);
    this.currentUser.set(null);
  }

  // Favorites Logic
  getFavorites(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`http://localhost:3000/favorites?userId=${userId}`);
  }

  addFavorite(userId: string, productId: string): Observable<any> {
    return this.http.post('http://localhost:3000/favorites', { userId, productId });
  }

  removeFavorite(favId: string): Observable<any> {
    return this.http.delete(`http://localhost:3000/favorites/${favId}`);
  }

  // Compatibility method for existing AuthGuard
  isLoggedInLegacy(): boolean {
    return localStorage.getItem(this.authKey) === 'true';
  }
}
