import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-grading',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-grading.component.html',
  styleUrl: './student-grading.component.css'
})
export class StudentGradingComponent {
  selectedCourse = 'BLM101';
  courses = [
    { code: 'BLM101', name: 'Bilgisayar Mühendisliğine Giriş' },
    { code: 'BLM205', name: 'Veri Yapıları' },
    { code: 'BLM303', name: 'İşletim Sistemleri' }
  ];

  students = [
    { id: '202301001', name: 'Ahmet Yılmaz', midterm: 75, final: 80, makeup: null, average: 78, letter: 'BB' },
    { id: '202301002', name: 'Ayşe Demir', midterm: 45, final: 50, makeup: 60, average: 54, letter: 'DD' },
    { id: '202301003', name: 'Mehmet Kaya', midterm: 90, final: 95, makeup: null, average: 93, letter: 'AA' },
    { id: '202301004', name: 'Fatma Çelik', midterm: 60, final: 65, makeup: null, average: 63, letter: 'CC' },
    { id: '202301005', name: 'Ali Vural', midterm: 30, final: null, makeup: null, average: null, letter: null }
  ];

  calculateGrade(student: any) {
    // Mock calculation logic
    const finalGrade = student.makeup || student.final || 0;
    const average = (student.midterm * 0.4) + (finalGrade * 0.6);
    student.average = Math.round(average);

    if (student.average >= 90) student.letter = 'AA';
    else if (student.average >= 85) student.letter = 'BA';
    else if (student.average >= 80) student.letter = 'BB';
    else if (student.average >= 75) student.letter = 'CB';
    else if (student.average >= 70) student.letter = 'CC';
    else if (student.average >= 60) student.letter = 'DC';
    else if (student.average >= 50) student.letter = 'DD';
    else student.letter = 'FF';
  }
}
