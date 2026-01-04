import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-exams',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-exams.component.html',
  styleUrl: './student-exams.component.css'
})
export class StudentExamsComponent {
  exams = [
    { courseCode: 'BLM303', courseName: 'İşletim Sistemleri', type: 'Final', date: '08.01.2026', time: '09:00', location: 'Lab-1, Lab-2', duration: '90 dk' },
    { courseCode: 'BLM305', courseName: 'Veritabanı Yönetimi', type: 'Final', date: '06.01.2026', time: '14:00', location: 'Amfi-1', duration: '60 dk' },
    { courseCode: 'BLM301', courseName: 'Yazılım Mühendisliği', type: 'Final', date: '05.01.2026', time: '10:00', location: 'D-102', duration: '75 dk' },
    { courseCode: 'MAT201', courseName: 'Diferansiyel Denklemler', type: 'Final', date: '10.01.2026', time: '13:00', location: 'D-201', duration: '120 dk' }
  ];
}
