import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';
import { User } from '../../models/user.model';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './register.component.html',
})
export class RegisterComponent {
    studentId = '';
    email = '';
    password = '';
    name = ''; // Adding name field as it's in the User model
    errorMessage = '';

    constructor(private authService: AuthService, private router: Router) { }

    register() {
        if (!this.studentId || !this.email || !this.password || !this.name) {
            this.errorMessage = 'Please fill in all fields';
            return;
        }

        const newUser: User = {
            id: 0, // Will be set by service
            username: this.studentId,
            email: this.email,
            password: this.password,
            name: this.name,
            role: 'student'
        };

        if (this.authService.register(newUser)) {
            this.router.navigate(['/login']);
        } else {
            this.errorMessage = 'User already exists';
        }
    }
}
