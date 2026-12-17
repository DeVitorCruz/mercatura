export type ThemeMode = 'dark' | 'light';

export interface AppThemes {
    id: number;
    app_type_id: number;
    name: string;
    slug: string;
    description: string | null;
    preview_image: string | null;
    thumbnail: string | null;
    is_active: boolean;
    is_default: boolean;
};