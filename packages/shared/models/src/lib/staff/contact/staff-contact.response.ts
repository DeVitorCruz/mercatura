import { StaffContact } from "./staff-contact.model";

export interface StaffContactResponse {
    message?: string;
    contact: Partial<StaffContact>;
};