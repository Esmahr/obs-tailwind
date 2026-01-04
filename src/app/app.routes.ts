import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { AcademicianDashboardComponent } from './academician/academician-dashboard/academician-dashboard.component';
import { StudentDashboardComponent } from './student/student-dashboard/student-dashboard.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
    { path: 'register', loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent) },
    { path: 'login', component: LoginComponent },
    { path: 'personal-info', loadComponent: () => import('./student/personal-info/personal-info.component').then(m => m.PersonalInfoComponent), canActivate: [authGuard] },
    {
        path: 'admin',
        component: AdminDashboardComponent,
        canActivate: [authGuard],
        data: { role: 'admin' },
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', loadComponent: () => import('./admin/admin-home/admin-home.component').then(m => m.AdminHomeComponent) },
            { path: 'users', loadComponent: () => import('./admin/user-management/user-management.component').then(m => m.UserManagementComponent) },
            { path: 'students', loadComponent: () => import('./admin/student-management/student-management.component').then(m => m.StudentManagementComponent) },
            { path: 'academicians', loadComponent: () => import('./admin/academician-management/academician-management.component').then(m => m.AcademicianManagementComponent) }
        ]
    },
    {
        path: 'academician',
        component: AcademicianDashboardComponent,
        canActivate: [authGuard],
        data: { role: 'academician' },
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', loadComponent: () => import('./academician/dashboard-home/dashboard-home.component').then(m => m.DashboardHomeComponent) },
            { path: 'courses', loadComponent: () => import('./academician/my-courses/my-courses.component').then(m => m.MyCoursesComponent) },
            { path: 'courses/:id', loadComponent: () => import('./academician/course-details/course-details.component').then(m => m.CourseDetailsComponent) },
            { path: 'grading', loadComponent: () => import('./academician/student-grading/student-grading.component').then(m => m.StudentGradingComponent) },
            { path: 'schedule', loadComponent: () => import('./academician/weekly-schedule/weekly-schedule.component').then(m => m.WeeklyScheduleComponent) },
            { path: 'advising', loadComponent: () => import('./academician/advising/advising.component').then(m => m.AdvisingComponent) },
            { path: 'exams', loadComponent: () => import('./academician/exam-schedule/exam-schedule.component').then(m => m.ExamScheduleComponent) },
            { path: 'announcements', loadComponent: () => import('./academician/announcements/announcements.component').then(m => m.AnnouncementsComponent) }
        ]
    },
    {
        path: 'student',
        component: StudentDashboardComponent,
        canActivate: [authGuard],
        data: { role: 'student' },
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', loadComponent: () => import('./student/student-home/student-home.component').then(m => m.StudentHomeComponent) },
            { path: 'courses', loadComponent: () => import('./student/student-courses/student-courses.component').then(m => m.StudentCoursesComponent) },
            { path: 'grades', loadComponent: () => import('./student/student-grades/student-grades.component').then(m => m.StudentGradesComponent) },
            { path: 'schedule', loadComponent: () => import('./student/student-schedule/student-schedule.component').then(m => m.StudentScheduleComponent) },
            { path: 'exams', loadComponent: () => import('./student/student-exams/student-exams.component').then(m => m.StudentExamsComponent) },
            { path: 'announcements', loadComponent: () => import('./student/student-announcements/student-announcements.component').then(m => m.StudentAnnouncementsComponent) }
        ]
    },
    { path: '', loadComponent: () => import('./landing/landing.component').then(m => m.LandingComponent) },
    { path: '**', redirectTo: '' }
];
