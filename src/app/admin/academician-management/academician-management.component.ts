import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-academician-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './academician-management.component.html',
  styleUrl: './academician-management.component.css'
})
export class AcademicianManagementComponent {
  academicians = [
    { id: 101, name: 'Prof. Dr. Ahmet Demir', department: 'Bilgisayar Mühendisliği', title: 'Prof. Dr.', email: 'ahmet.demir@uni.edu.tr' },
    { id: 102, name: 'Doç. Dr. Mehmet Öz', department: 'Yazılım Mühendisliği', title: 'Doç. Dr.', email: 'mehmet.oz@uni.edu.tr' },
    { id: 103, name: 'Dr. Öğr. Üyesi Zeynep Yılmaz', department: 'Bilgisayar Mühendisliği', title: 'Dr. Öğr. Üyesi', email: 'zeynep.yilmaz@uni.edu.tr' },
    { id: 104, name: 'Öğr. Gör. Ali Veli', department: 'Bilişim Sistemleri', title: 'Öğr. Gör.', email: 'ali.veli@uni.edu.tr' }
  ];

  searchTerm = '';

  get filteredAcademicians() {
    return this.academicians.filter(academician =>
      academician.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      academician.department.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  editAcademician(academician: any) {
    console.log('Edit academician', academician);
  }

  deleteAcademician(academician: any) {
    if (confirm(academician.name + ' isimli akademisyeni silmek istediğinize emin misiniz?')) {
      console.log('Delete academician', academician);
    }
  }
}
