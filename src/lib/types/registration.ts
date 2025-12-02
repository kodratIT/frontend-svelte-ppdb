// Registration Types
export interface Registration {
    id: string;
    registration_number: string;
    user_id: string;
    school_id: string;
    period_id: string;
    path_id: string;
    student_nisn: string;
    student_nik: string;
    student_name: string;
    birth_place: string;
    birth_date: string;
    gender: 'male' | 'female';
    address: string;
    previous_school: string;
    status: 'draft' | 'submitted' | 'verified' | 'accepted' | 'rejected' | 'enrolled' | 'expired';
    rejection_reason?: string;
    score?: number;
    rank?: number;
    created_at: string;
    updated_at: string;
}

export interface RegistrationFormData {
    student_nisn: string;
    student_nik: string;
    student_name: string;
    birth_place: string;
    birth_date: string;
    gender: 'male' | 'female';
    address: string;
    previous_school: string;
    path_id: string;
    path_data?: Record<string, unknown>;
}
