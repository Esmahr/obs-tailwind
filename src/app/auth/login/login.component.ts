import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  username = '';
  password = '';
  errorMessage = '';

  // CAPTCHA properties
  captchaNum1 = 0;
  captchaNum2 = 0;
  captchaAnswer: number | null = null;
  userCaptchaAnswer: number | null = null;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() {
    this.generateCaptcha();
  }

  generateCaptcha() {
    this.captchaNum1 = Math.floor(Math.random() * 10);
    this.captchaNum2 = Math.floor(Math.random() * 10);
    this.captchaAnswer = this.captchaNum1 + this.captchaNum2;
    this.userCaptchaAnswer = null; // Reset user answer
  }

  login() {
    this.errorMessage = '';

    if (!this.username || !this.password) {
      this.errorMessage = 'Lütfen kullanıcı adı ve şifre giriniz.';
      return;
    }

    if (this.userCaptchaAnswer !== this.captchaAnswer) {
      this.errorMessage = 'Matematik işleminin sonucu yanlış. Lütfen tekrar deneyiniz.';
      this.generateCaptcha(); // Regenerate for security
      return;
    }

    if (this.authService.login(this.username, this.password)) {
      // Navigation is handled in AuthService
    } else {
      this.errorMessage = 'Kullanıcı adı veya şifre hatalı.';
      this.generateCaptcha();
    }
  }

  forgotPassword() {
    alert('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.');
  }
}
