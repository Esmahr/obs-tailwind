import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-announcements',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './announcements.component.html',
  styleUrl: './announcements.component.css'
})
export class AnnouncementsComponent {
  isModalOpen = false;
  newAnnouncement = {
    title: '',
    content: '',
    date: new Date().toLocaleDateString('tr-TR'),
    course: 'Tümü'
  };

  announcements = [
    { title: 'BLM101 - Final Sınavı Hakkında', content: 'Final sınavı 4 Ocak 2026 tarihinde D-102 dersliğinde yapılacaktır. Hesap makinesi getirilmesi serbesttir.', date: '02.01.2026', course: 'BLM101' },
    { title: 'BLM205 - Proje Teslimi', content: 'Dönem projesi teslim tarihi 1 hafta uzatılmıştır. Yeni teslim tarihi 15 Ocak 2026.', date: '28.12.2025', course: 'BLM205' },
    { title: 'Genel Duyuru - Ofis Saatleri', content: 'Bu hafta ofis saatlerim Çarşamba 14:00-16:00 olarak güncellenmiştir.', date: '25.12.2025', course: 'Tümü' }
  ];

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.resetForm();
  }

  saveAnnouncement() {
    if (this.newAnnouncement.title && this.newAnnouncement.content) {
      this.announcements.unshift({ ...this.newAnnouncement });
      this.closeModal();
    }
  }

  resetForm() {
    this.newAnnouncement = {
      title: '',
      content: '',
      date: new Date().toLocaleDateString('tr-TR'),
      course: 'Tümü'
    };
  }
}
