import { StaffFaq } from "./staff-faq.model";

export interface StaffFaqResponse {
    message: string;
    faq: Partial<StaffFaq>;
};