import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-landing',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './landing.component.html',
    styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit, OnDestroy {
    images = [
        { src: 'assets/images/campus.png', alt: 'University Campus', title: 'Öğrenci Bilgi Sistemi', desc: 'Eğitim hayatınızı dijitalleştirin.' },
        { src: 'assets/images/library.png', alt: 'Library', title: 'Akademik Başarı', desc: 'Derslerinizi ve notlarınızı kolayca takip edin.' }
    ];

    announcements = [
        { title: '2025-2026 Güz Dönemi Ders Kayıtları', date: '02.01.2026', content: 'Ders kayıt işlemleri 5-10 Ocak tarihleri arasında yapılacaktır.' },
        { title: 'Final Sınav Programı', date: '28.12.2025', content: 'Final sınav programı açıklanmıştır. Sınav takvimi sayfasından erişebilirsiniz.' },
        { title: 'Kütüphane Çalışma Saatleri', date: '25.12.2025', content: 'Final haftası boyunca kütüphanemiz 7/24 hizmet verecektir.' }
    ];

    currentIndex = 0;
    intervalId: any;

    ngOnInit() {
        this.startCarousel();
    }

    ngOnDestroy() {
        this.stopCarousel();
    }

    startCarousel() {
        this.intervalId = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }

    stopCarousel() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }

    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    }

    goToSlide(index: number) {
        this.currentIndex = index;
        this.stopCarousel();
        this.startCarousel();
    }
}
