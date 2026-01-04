import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-announcements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-announcements.component.html',
  styleUrl: './student-announcements.component.css'
})
export class StudentAnnouncementsComponent {
  announcements = [
    { title: 'Final Sınav Programı Açıklandı', content: '2025-2026 Güz Dönemi final sınav programı web sitemizde yayınlanmıştır.', date: '02.01.2026', sender: 'Öğrenci İşleri', type: 'Genel' },
    { title: 'BLM303 - Proje Teslim Tarihi', content: 'İşletim Sistemleri projesi teslim tarihi 10 Ocak 2026 olarak güncellenmiştir.', date: '28.12.2025', sender: 'Dr. Öğr. Üyesi Zeynep Yılmaz', type: 'Ders' },
    { title: 'Kütüphane Çalışma Saatleri', content: 'Final haftası boyunca kütüphanemiz 7/24 hizmet verecektir.', date: '25.12.2025', sender: 'Kütüphane', type: 'Genel' }
  ];
}
