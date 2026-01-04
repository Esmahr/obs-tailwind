import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSig = signal<User | null>(null);
  private readonly STORAGE_KEY = 'users';
  private readonly CURRENT_USER_KEY = 'currentUser';

  constructor(private router: Router) {
    this.initializeUsers();
    const storedUser = localStorage.getItem(this.CURRENT_USER_KEY);
    if (storedUser) {
      this.currentUserSig.set(JSON.parse(storedUser));
    }
  }

  get currentUser() {
    return this.currentUserSig.asReadonly();
  }

  private initializeUsers() {
    const users = this.getStoredUsers();
    if (users.length === 0) {
      // Create default admin user
      const adminUser: User = {
        id: 1,
        username: 'admin',
        password: '111',
        name: 'System Admin',
        email: 'admin@university.edu',
        role: 'admin',
        isFirstLogin: false
      };
      this.saveUsers([adminUser]);
    }
  }

  private getStoredUsers(): User[] {
    const usersJson = localStorage.getItem(this.STORAGE_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  }

  private saveUsers(users: User[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
  }

  register(user: User): boolean {
    const users = this.getStoredUsers();
    if (users.some(u => u.username === user.username || u.email === user.email)) {
      return false; // User already exists
    }

    user.id = Math.floor(Math.random() * 10000);
    user.role = 'student'; // Default role
    user.isFirstLogin = true;

    users.push(user);
    this.saveUsers(users);
    return true;
  }

  login(username: string, password?: string): boolean {
    const users = this.getStoredUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      this.currentUserSig.set(user);
      localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));

      if (user.isFirstLogin) {
        this.router.navigate(['/personal-info']);
      } else {
        // Redirect to specific dashboard based on role
        switch (user.role) {
          case 'admin':
            this.router.navigate(['/admin']);
            break;
          case 'academician':
            this.router.navigate(['/academician']);
            break;
          case 'student':
            this.router.navigate(['/student']);
            break;
          default:
            this.router.navigate(['/']);
        }
      }
      return true;
    }
    return false;
  }

  logout() {
    this.currentUserSig.set(null);
    localStorage.removeItem(this.CURRENT_USER_KEY);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.currentUserSig();
  }

  hasRole(role: UserRole): boolean {
    return this.currentUserSig()?.role === role;
  }

  getUsers(): User[] {
    return this.getStoredUsers();
  }

  updateUserRole(userId: number, role: UserRole) {
    const users = this.getStoredUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      users[userIndex].role = role;
      this.saveUsers(users);

      // Update current user if it's the same user
      const currentUser = this.currentUserSig();
      if (currentUser && currentUser.id === userId) {
        const updatedUser = { ...currentUser, role };
        this.currentUserSig.set(updatedUser);
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(updatedUser));
      }
    }
  }

  updateUserInfo(userId: number, info: any) {
    const users = this.getStoredUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      users[userIndex].personalInfo = info;
      users[userIndex].isFirstLogin = false;
      this.saveUsers(users);

      // Update current user
      const currentUser = this.currentUserSig();
      if (currentUser && currentUser.id === userId) {
        const updatedUser = { ...currentUser, personalInfo: info, isFirstLogin: false };
        this.currentUserSig.set(updatedUser);
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(updatedUser));
      }
    }
  }
}
