import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-home',
  imports: [],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css'
})
export class DashboardHomeComponent {
  stats = [
    { title: 'Toplam Öğrenci', value: 142, icon: 'groups', color: 'bg-blue-500' },
    { title: 'Aktif Dersler', value: 4, icon: 'menu_book', color: 'bg-green-500' },
    { title: 'Bekleyen Görevler', value: 7, icon: 'assignment', color: 'bg-orange-500' },
    { title: 'Okunmamış Mesajlar', value: 3, icon: 'mail', color: 'bg-purple-500' }
  ];

  todaySchedule = [
    { time: '09:00 - 11:50', course: 'BLM101 - Bilgisayar Müh. Giriş', location: 'D-102' },
    { time: '13:00 - 15:50', course: 'BLM205 - Veri Yapıları', location: 'Lab-2' }
  ];

  announcements = [
    { title: 'Final Sınav Takvimi Açıklandı', date: '04.01.2026', type: 'Genel' },
    { title: 'Sistem Bakım Çalışması', date: '02.01.2026', type: 'Sistem' },
    { title: 'Proje Teslim Tarihleri', date: '28.12.2025', type: 'Ders' }
  ];
}
