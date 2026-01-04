import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './my-courses.component.html',
  styleUrl: './my-courses.component.css'
})
export class MyCoursesComponent {
  isModalOpen = false;
  newCourse = {
    code: '',
    name: '',
    semester: '2025-2026 Güz',
    students: 0,
    credit: 0,
    type: 'Zorunlu'
  };

  courses = [
    { code: 'BLM101', name: 'Bilgisayar Mühendisliğine Giriş', semester: '2025-2026 Güz', students: 45, credit: 3, type: 'Zorunlu' },
    { code: 'BLM205', name: 'Veri Yapıları', semester: '2025-2026 Güz', students: 52, credit: 4, type: 'Zorunlu' },
    { code: 'BLM303', name: 'İşletim Sistemleri', semester: '2025-2026 Güz', students: 38, credit: 4, type: 'Zorunlu' },
    { code: 'BLM412', name: 'Yapay Zeka Uygulamaları', semester: '2025-2026 Güz', students: 25, credit: 3, type: 'Seçmeli' }
  ];

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.resetForm();
  }

  saveCourse() {
    if (this.newCourse.code && this.newCourse.name) {
      this.courses.push({ ...this.newCourse });
      this.closeModal();
    }
  }

  resetForm() {
    this.newCourse = {
      code: '',
      name: '',
      semester: '2025-2026 Güz',
      students: 0,
      credit: 0,
      type: 'Zorunlu'
    };
  }
}
