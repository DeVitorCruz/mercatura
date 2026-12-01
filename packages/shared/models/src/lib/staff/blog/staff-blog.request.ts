export interface StaffCreateBlogRequest {
    title: string;
    slug: string | null;
    excerpt: string | null;
    body: string;
    cover_image: string | null;
};

export interface StaffUpdateBlogRequest extends Partial<StaffCreateBlogRequest> {};

export interface StaffPublishBlogRequest {
    publish?: boolean;
};