import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-grades',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-grades.component.html',
  styleUrl: './student-grades.component.css'
})
export class StudentGradesComponent {
  grades = [
    { code: 'BLM303', name: 'İşletim Sistemleri', midterm: 75, final: null, average: null, letter: null, status: 'Devam Ediyor' },
    { code: 'BLM305', name: 'Veritabanı Yönetimi', midterm: 82, final: null, average: null, letter: null, status: 'Devam Ediyor' },
    { code: 'BLM301', name: 'Yazılım Mühendisliği', midterm: 65, final: null, average: null, letter: null, status: 'Devam Ediyor' },
    { code: 'BLM307', name: 'Web Programlama', midterm: 90, final: null, average: null, letter: null, status: 'Devam Ediyor' },
    { code: 'MAT201', name: 'Diferansiyel Denklemler', midterm: 45, final: null, average: null, letter: null, status: 'Devam Ediyor' },
    { code: 'ISG101', name: 'İş Sağlığı ve Güvenliği I', midterm: 88, final: null, average: null, letter: null, status: 'Devam Ediyor' }
  ];

  calculateAverage(midterm: number | null, final: number | null): string {
    if (midterm === null) return '-';
    if (final === null) return '-';
    return (midterm * 0.4 + final * 0.6).toFixed(1);
  }
}
