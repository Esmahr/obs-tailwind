import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weekly-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weekly-schedule.component.html',
  styleUrl: './weekly-schedule.component.css'
})
export class WeeklyScheduleComponent {
  days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
  hours = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

  schedule: any = {
    'Pazartesi': {
      '09:00': { code: 'BLM101', name: 'Bilgisayar Müh. Giriş', location: 'D-102', color: 'bg-blue-100 border-blue-300 text-blue-800' },
      '10:00': { code: 'BLM101', name: 'Bilgisayar Müh. Giriş', location: 'D-102', color: 'bg-blue-100 border-blue-300 text-blue-800' },
      '11:00': { code: 'BLM101', name: 'Bilgisayar Müh. Giriş', location: 'D-102', color: 'bg-blue-100 border-blue-300 text-blue-800' }
    },
    'Salı': {
      '13:00': { code: 'BLM205', name: 'Veri Yapıları', location: 'Lab-2', color: 'bg-green-100 border-green-300 text-green-800' },
      '14:00': { code: 'BLM205', name: 'Veri Yapıları', location: 'Lab-2', color: 'bg-green-100 border-green-300 text-green-800' },
      '15:00': { code: 'BLM205', name: 'Veri Yapıları', location: 'Lab-2', color: 'bg-green-100 border-green-300 text-green-800' }
    },
    'Çarşamba': {
      '10:00': { code: 'BLM303', name: 'İşletim Sistemleri', location: 'D-201', color: 'bg-purple-100 border-purple-300 text-purple-800' },
      '11:00': { code: 'BLM303', name: 'İşletim Sistemleri', location: 'D-201', color: 'bg-purple-100 border-purple-300 text-purple-800' }
    },
    'Perşembe': {
      '14:00': { code: 'BLM412', name: 'Yapay Zeka', location: 'Lab-1', color: 'bg-orange-100 border-orange-300 text-orange-800' },
      '15:00': { code: 'BLM412', name: 'Yapay Zeka', location: 'Lab-1', color: 'bg-orange-100 border-orange-300 text-orange-800' }
    },
    'Cuma': {}
  };

  getEvent(day: string, hour: string) {
    return this.schedule[day]?.[hour];
  }
}
