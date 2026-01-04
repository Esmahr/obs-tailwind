import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-academician-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './academician-dashboard.component.html',
  styleUrls: ['./academician-dashboard.component.css']
})
export class AcademicianDashboardComponent {
  isSidebarOpen = false;

  constructor(private authService: AuthService) { }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout() {
    this.authService.logout();
  }
}
