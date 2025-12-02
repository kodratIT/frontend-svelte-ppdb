// User Types
export interface User {
    id: string;
    email: string;
    full_name: string;
    phone?: string;
    role: 'super_admin' | 'school_admin' | 'parent';
    school_id?: string;
    created_at: string;
    updated_at: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    full_name: string;
    phone: string;
    nik: string;
}
