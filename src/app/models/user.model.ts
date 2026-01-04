export type UserRole = 'admin' | 'academician' | 'student';

export interface PersonalInfo {
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
    department: string;
}

export interface User {
    id: number;
    username: string; // This will be studentId for students
    password?: string;
    name: string;
    email: string;
    role: UserRole;
    isFirstLogin?: boolean;
    personalInfo?: PersonalInfo;
}
