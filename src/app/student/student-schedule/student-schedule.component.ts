import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-schedule.component.html',
  styleUrl: './student-schedule.component.css'
})
export class StudentScheduleComponent {
  days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
  hours = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

  schedule: any = {
    'Pazartesi': [
      { start: 9, duration: 3, course: 'BLM303 İşletim Sistemleri', location: 'D-102', color: 'blue' },
      { start: 13, duration: 3, course: 'BLM305 Veritabanı Yönetimi', location: 'Lab-2', color: 'green' }
    ],
    'Salı': [
      { start: 10, duration: 3, course: 'BLM301 Yazılım Mühendisliği', location: 'Amfi-1', color: 'purple' }
    ],
    'Çarşamba': [
      { start: 14, duration: 3, course: 'BLM307 Web Programlama', location: 'Lab-1', color: 'orange' }
    ],
    'Perşembe': [
      { start: 9, duration: 3, course: 'MAT201 Diferansiyel Denklemler', location: 'D-201', color: 'red' }
    ],
    'Cuma': [
      { start: 15, duration: 2, course: 'ISG101 İş Sağlığı ve Güvenliği I', location: 'Online', color: 'teal' }
    ]
  };

  getEvent(day: string, hour: string): any {
    const hourInt = parseInt(hour.split(':')[0]);
    return this.schedule[day]?.find((e: any) => e.start === hourInt);
  }

  isEventStart(day: string, hour: string): boolean {
    return !!this.getEvent(day, hour);
  }

  shouldSkipCell(day: string, hour: string): boolean {
    const hourInt = parseInt(hour.split(':')[0]);
    const event = this.schedule[day]?.find((e: any) => hourInt > e.start && hourInt < e.start + e.duration);
    return !!event;
  }
}
