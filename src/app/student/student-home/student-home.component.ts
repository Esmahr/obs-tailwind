import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-student-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-home.component.html',
  styleUrl: './student-home.component.css'
})
export class StudentHomeComponent {
  private authService = inject(AuthService);
  currentUser = this.authService.currentUser;

  stats = [
    { title: 'Genel Ortalama', value: '3.45', icon: 'grade', color: 'blue' },
    { title: 'Kayıtlı Dersler', value: '6', icon: 'class', color: 'green' },
    { title: 'Kredi', value: '18', icon: 'functions', color: 'purple' },
    { title: 'Duyurular', value: '2', icon: 'campaign', color: 'orange' }
  ];

  todaySchedule = [
    { time: '09:00 - 11:50', course: 'BLM303 İşletim Sistemleri', location: 'D-102' },
    { time: '13:00 - 15:50', course: 'BLM305 Veritabanı Yönetimi', location: 'Lab-2' }
  ];
}
