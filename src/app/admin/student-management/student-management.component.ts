import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-management.component.html',
  styleUrl: './student-management.component.css'
})
export class StudentManagementComponent {
  students = [
    { id: 2021001, name: 'Ali Veli', department: 'Bilgisayar Mühendisliği', gpa: 3.45, status: 'Aktif' },
    { id: 2021002, name: 'Ayşe Yılmaz', department: 'Endüstri Mühendisliği', gpa: 2.80, status: 'Aktif' },
    { id: 2021003, name: 'Mehmet Demir', department: 'Elektrik-Elektronik Müh.', gpa: 3.10, status: 'Kayıt Dondurdu' },
    { id: 2021004, name: 'Zeynep Kaya', department: 'Bilgisayar Mühendisliği', gpa: 3.90, status: 'Aktif' },
    { id: 2021005, name: 'Fatma Çelik', department: 'Makine Mühendisliği', gpa: 2.50, status: 'Pasif' }
  ];

  searchTerm = '';

  get filteredStudents() {
    return this.students.filter(student =>
      student.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      student.department.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      student.id.toString().includes(this.searchTerm)
    );
  }

  editStudent(student: any) {
    console.log('Edit student', student);
  }

  deleteStudent(student: any) {
    if (confirm(student.name + ' isimli öğrenciyi silmek istediğinize emin misiniz?')) {
      console.log('Delete student', student);
    }
  }
}
