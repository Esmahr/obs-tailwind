import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-exam-schedule',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exam-schedule.component.html',
  styleUrl: './exam-schedule.component.css'
})
export class ExamScheduleComponent {
  isModalOpen = false;
  isInvigilatorDropdownOpen = false;

  availableInvigilators = [
    'Arş. Gör. Ali Veli',
    'Arş. Gör. Ayşe Fatma',
    'Öğr. Gör. Mehmet Can',
    'Dr. Öğr. Üyesi Zeynep Yılmaz',
    'Prof. Dr. Ahmet Demir'
  ];

  newExam = {
    courseCode: '',
    courseName: '',
    type: 'Final',
    date: '',
    time: '',
    location: '',
    selectedInvigilators: [] as string[]
  };

  exams = [
    { courseCode: 'BLM101', courseName: 'Bilgisayar Müh. Giriş', type: 'Final', date: '04.01.2026', time: '10:00', location: 'D-102, D-103', invigilators: 'Arş. Gör. Ali Veli' },
    { courseCode: 'BLM205', courseName: 'Veri Yapıları', type: 'Final', date: '06.01.2026', time: '14:00', location: 'Amfi-1', invigilators: 'Arş. Gör. Ayşe Fatma' },
    { courseCode: 'BLM303', courseName: 'İşletim Sistemleri', type: 'Final', date: '08.01.2026', time: '09:00', location: 'Lab-1, Lab-2', invigilators: 'Öğr. Gör. Mehmet Can' },
    { courseCode: 'BLM412', courseName: 'Yapay Zeka', type: 'Proje Sunumu', date: '10.01.2026', time: '13:00', location: 'Toplantı Salonu', invigilators: '-' }
  ];

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.isInvigilatorDropdownOpen = false;
    this.resetForm();
  }

  toggleInvigilatorDropdown() {
    this.isInvigilatorDropdownOpen = !this.isInvigilatorDropdownOpen;
  }

  selectInvigilator(invigilator: string) {
    if (!this.newExam.selectedInvigilators.includes(invigilator)) {
      this.newExam.selectedInvigilators.push(invigilator);
    }
    this.isInvigilatorDropdownOpen = false;
  }

  removeInvigilator(invigilator: string) {
    this.newExam.selectedInvigilators = this.newExam.selectedInvigilators.filter(i => i !== invigilator);
  }

  saveExam() {
    if (this.newExam.courseCode && this.newExam.date) {
      this.exams.push({
        courseCode: this.newExam.courseCode,
        courseName: this.newExam.courseName,
        type: this.newExam.type,
        date: this.newExam.date,
        time: this.newExam.time,
        location: this.newExam.location,
        invigilators: this.newExam.selectedInvigilators.join(', ')
      });
      this.closeModal();
    }
  }

  resetForm() {
    this.newExam = {
      courseCode: '',
      courseName: '',
      type: 'Final',
      date: '',
      time: '',
      location: '',
      selectedInvigilators: []
    };
  }

  downloadPDF() {
    const data = document.getElementById('exam-schedule-container');
    if (data) {
      html2canvas(data).then(canvas => {
        const imgWidth = 208;
        const pageHeight = 295;
        const imgHeight = canvas.height * imgWidth / canvas.width;
        const heightLeft = imgHeight;

        const contentDataURL = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const position = 0;
        pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight);
        pdf.save('sinav-takvimi.pdf');
      });
    }
  }
}
