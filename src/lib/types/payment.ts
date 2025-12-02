// Payment Types
export interface Payment {
    id: string;
    registration_id: string;
    amount: number;
    method: 'bank_transfer' | 'virtual_account' | 'e_wallet' | 'qris';
    status: 'unpaid' | 'pending' | 'paid' | 'failed';
    payment_date?: string;
    proof_url?: string;
    va_number?: string;
    qr_code?: string;
    created_at: string;
    updated_at: string;
}

export interface PaymentMethodOption {
    id: string;
    name: string;
    type: Payment['method'];
    description?: string;
    fee?: number;
}
