import { StaffBlog } from "./staff-blog.model";

export interface StaffBlogResponse {
    message: string;
    post: Partial<StaffBlog>;
};