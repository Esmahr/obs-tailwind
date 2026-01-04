import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-courses',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-courses.component.html',
  styleUrl: './student-courses.component.css'
})
export class StudentCoursesComponent {
  courses = [
    { code: 'BLM303', name: 'İşletim Sistemleri', credit: 4, instructor: 'Dr. Öğr. Üyesi Zeynep Yılmaz', day: 'Pazartesi', time: '09:00 - 11:50', room: 'D-102' },
    { code: 'BLM305', name: 'Veritabanı Yönetimi', credit: 3, instructor: 'Prof. Dr. Ahmet Demir', day: 'Pazartesi', time: '13:00 - 15:50', room: 'Lab-2' },
    { code: 'BLM301', name: 'Yazılım Mühendisliği', credit: 3, instructor: 'Doç. Dr. Mehmet Öz', day: 'Salı', time: '10:00 - 12:50', room: 'Amfi-1' },
    { code: 'BLM307', name: 'Web Programlama', credit: 3, instructor: 'Öğr. Gör. Ali Veli', day: 'Çarşamba', time: '14:00 - 16:50', room: 'Lab-1' },
    { code: 'MAT201', name: 'Diferansiyel Denklemler', credit: 4, instructor: 'Prof. Dr. Ayşe Kaya', day: 'Perşembe', time: '09:00 - 11:50', room: 'D-201' },
    { code: 'ISG101', name: 'İş Sağlığı ve Güvenliği I', credit: 2, instructor: 'Uzm. Hasan Yılmaz', day: 'Cuma', time: '15:00 - 16:50', room: 'Online' }
  ];
}
