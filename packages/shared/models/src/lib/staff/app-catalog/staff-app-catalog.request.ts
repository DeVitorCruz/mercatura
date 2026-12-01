import { StaffAppCatalog } from "./staff-app-catalog.model";

// --- Request ---
export interface StaffCreateAppCatalogRequest extends Omit<StaffAppCatalog, 'id'> {};
export interface StaffUpdateAppCatalogRequest extends Partial<StaffCreateAppCatalogRequest> {};