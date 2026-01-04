import { Component } from '@angular/core';

@Component({
  selector: 'app-advising',
  imports: [],
  templateUrl: './advising.component.html',
  styleUrl: './advising.component.css'
})
export class AdvisingComponent {
  students = [
    { id: '202301001', name: 'Ahmet Yılmaz', department: 'Bilgisayar Mühendisliği', year: 3, gpa: 3.45, status: 'Aktif' },
    { id: '202301002', name: 'Ayşe Demir', department: 'Bilgisayar Mühendisliği', year: 2, gpa: 2.80, status: 'Aktif' },
    { id: '202301003', name: 'Mehmet Kaya', department: 'Bilgisayar Mühendisliği', year: 4, gpa: 3.90, status: 'Aktif' },
    { id: '202301004', name: 'Fatma Çelik', department: 'Bilgisayar Mühendisliği', year: 1, gpa: 3.10, status: 'Kayıt Dondurdu' },
    { id: '202301005', name: 'Ali Vural', department: 'Bilgisayar Mühendisliği', year: 2, gpa: 2.15, status: 'Aktif' }
  ];
}
