import { StaffFaq } from "./staff-faq.model";

export interface StaffCreateFaqRequest extends Omit<StaffFaq, 'id'> {};
export interface StaffUpdateFaqRequest extends Partial<StaffCreateFaqRequest> {};