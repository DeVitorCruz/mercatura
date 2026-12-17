export interface User {
    id: number;
    name: string;
    email: string;
    roles?: string[] | string;
    permissions?: string[] | string;
    created_at?: string;
    updated_at?: string;
};
