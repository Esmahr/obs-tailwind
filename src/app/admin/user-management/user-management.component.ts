import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { User, UserRole } from '../../models/user.model';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
  private authService = inject(AuthService);
  users: User[] = [];
  searchTerm = '';

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.users = this.authService.getUsers();
  }

  get filteredUsers() {
    return this.users.filter(user =>
      user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  updateRole(user: User, event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const newRole = selectElement.value as UserRole;

    if (newRole) {
      this.authService.updateUserRole(user.id, newRole);
      this.loadUsers();
    }
  }

  deleteUser(userId: number) {
    if (confirm('Bu kullanıcıyı silmek istediğinize emin misiniz?')) {
      // In a real app, call service to delete
      console.log('Deleting user', userId);
    }
  }
}
