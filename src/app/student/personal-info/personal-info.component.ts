import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { PersonalInfo } from '../../models/user.model';

@Component({
    selector: 'app-personal-info',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './personal-info.component.html',
})
export class PersonalInfoComponent {
    info: PersonalInfo = {
        firstName: '',
        lastName: '',
        phone: '',
        address: '',
        department: ''
    };

    departments: string[] = [
        'Bilgisayar Mühendisliği',
        'Elektrik-Elektronik Mühendisliği',
        'Makine Mühendisliği',
        'İnşaat Mühendisliği',
        'Endüstri Mühendisliği',
        'Tıp Fakültesi',
        'Hukuk Fakültesi',
        'İşletme',
        'İktisat',
        'Psikoloji',
        'Mimarlık',
        'Diş Hekimliği',
        'Eczacılık',
        'Hemşirelik',
        'Eğitim Fakültesi'
    ];

    constructor(private authService: AuthService, private router: Router) { }

    submitInfo() {
        const currentUser = this.authService.currentUser();
        if (currentUser) {
            this.authService.updateUserInfo(currentUser.id, this.info);

            // Redirect based on role
            // If embedded in dashboard, we don't need to navigate, just update state
            // But for safety, we can reload or navigate to self to refresh

            // Since we are likely in the dashboard, just stay there. 
            // The auth service update will trigger the computed signal in the dashboard.
            // However, to be safe and ensure clean state:
            if (currentUser.role === 'student') {
                // Do nothing, let the dashboard reactivity handle it
            } else {
                // For other roles (unlikely here), navigate
                this.router.navigate(['/']);
            }
        }
    }
}
