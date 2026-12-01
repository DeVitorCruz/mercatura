import { AppThemes } from "../../theme/theme.model";

export interface StaffAppCatalog {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    icon: string | null;
    db_template: string | null;
    is_active: boolean;
    themes?: AppThemes | AppThemes[];
    tenant_apps_count?: number;
};