import { StaffAppCatalog } from "./staff-app-catalog.model";

export interface StaffAppCatalogResponse {
    message?: string;
    app_type?: Partial<StaffAppCatalog>;
};