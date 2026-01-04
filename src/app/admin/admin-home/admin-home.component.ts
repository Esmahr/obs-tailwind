import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-admin-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-home.component.html',
  styleUrl: './admin-home.component.css'
})
export class AdminHomeComponent {
  private authService = inject(AuthService);

  stats = [
    { title: 'Toplam Kullanıcı', value: this.authService.getUsers().length, icon: 'group', color: 'blue' },
    { title: 'Öğrenci Sayısı', value: this.authService.getUsers().filter(u => u.role === 'student').length, icon: 'school', color: 'green' },
    { title: 'Akademisyen Sayısı', value: this.authService.getUsers().filter(u => u.role === 'academician').length, icon: 'person_outline', color: 'purple' },
    { title: 'Aktif Dersler', value: '42', icon: 'class', color: 'orange' }
  ];

  recentActivities = [
    { user: 'Ahmet Yılmaz', action: 'Yeni kayıt oluşturuldu', time: '10 dk önce', type: 'success' },
    { user: 'Mehmet Öz', action: 'Not girişi yapıldı', time: '25 dk önce', type: 'info' },
    { user: 'Ayşe Kaya', action: 'Duyuru yayınlandı', time: '1 saat önce', type: 'warning' },
    { user: 'Ali Veli', action: 'Şifre sıfırlama talebi', time: '2 saat önce', type: 'error' }
  ];
}
