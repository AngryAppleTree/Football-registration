export interface Player {
    id: string;
    name: string;
    dateOfBirth: string; // ISO 8601 date string
    schoolYear: 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7';
    stripSize: '6-8' | '8-10' | '10-12' | '12-14';
}

export interface Parent {
    id: string;
    name: string;
    email: string;
    phone: string;
    relationship: 'Parent' | 'Guardian' | 'Other';
    otherRelationship?: string;
    emergencyContact?: {
        name: string;
        phone: string;
        relationship: string;
    };
}

export type RegistrationStatus = 'pending' | 'approved' | 'rejected' | 'waitlist';
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

export interface Registration {
    id: string;
    playerId: string;
    parentId: string;
    seasonId: string;
    paymentStatus: PaymentStatus;
    registrationDate: string; // ISO 8601 date string
    notes?: string;
}

export interface Season {
    id: string;
    name: string; // e.g., "Fall 2025"
    startDate: string;
    endDate: string;
    registrationDeadline: string;
    fee: number;
}
