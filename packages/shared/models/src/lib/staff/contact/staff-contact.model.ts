import { StaffUser } from "../user/staff-user.model";

export type ContactStatus = 
    'unread' | 'read' | 'replied';

export interface StaffContact {
    id: number;
    name: string;
    email: string;
    subject: string | null;
    message: string;
    reply: string | null; 
    replied_by: string | null;
    replied_at: string | null;
    status: ContactStatus;
    user?: StaffUser;
};