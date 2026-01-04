import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-details.component.html',
  styleUrl: './course-details.component.css'
})
export class CourseDetailsComponent implements OnInit {
  courseId: string | null = '';
  activeTab = 'overview';

  course = {
    code: 'BLM101',
    name: 'Bilgisayar Mühendisliğine Giriş',
    semester: '2025-2026 Güz',
    description: 'Bu ders, bilgisayar mühendisliği disiplinine genel bir bakış sunar. Temel kavramlar, tarihçe, etik ve mesleki sorumluluklar ele alınır.',
    objectives: [
      'Bilgisayar mühendisliği temel kavramlarını anlamak',
      'Algoritmik düşünme becerisi kazanmak',
      'Mesleki etik kurallarını öğrenmek'
    ],
    syllabus: [
      { week: 1, topic: 'Ders Tanıtımı ve Tarihçe' },
      { week: 2, topic: 'Bilgisayar Sistemlerine Giriş' },
      { week: 3, topic: 'Veri Temsili ve Sayı Sistemleri' },
      { week: 4, topic: 'Algoritma ve Akış Şemaları' }
    ]
  };

  students = [
    { id: '202301001', name: 'Ahmet Yılmaz', email: 'ahmet@uni.edu.tr' },
    { id: '202301002', name: 'Ayşe Demir', email: 'ayse@uni.edu.tr' },
    { id: '202301003', name: 'Mehmet Kaya', email: 'mehmet@uni.edu.tr' }
  ];

  assignments = [
    { title: 'Vize Projesi', dueDate: '15.11.2025', status: 'Tamamlandı' },
    { title: 'Final Ödevi', dueDate: '05.01.2026', status: 'Aktif' }
  ];

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.courseId = this.route.snapshot.paramMap.get('id');
    // In a real app, fetch course details by ID here
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}
