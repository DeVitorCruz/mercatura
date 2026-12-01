export interface StaffFaq {
    id: number;
    question: string;
    answer: string;
    category: string | null;
    order: number;
    active: boolean;
};