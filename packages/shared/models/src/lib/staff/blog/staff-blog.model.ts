import { StaffUser } from "../user/staff-user.model";

export type BlogStatus = 'draft' | 'published';

export interface StaffBlog {
    id: number;
    user_id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    body: string;
    cover_image: string | null;
    status: BlogStatus;
    published_at: string | null;
    author?: StaffUser;
};