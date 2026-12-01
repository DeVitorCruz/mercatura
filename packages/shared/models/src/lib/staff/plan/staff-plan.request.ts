import { StaffPlan } from "./staff-plan.model";

// --- Request ----
export interface StaffCreatePlanRequest extends Omit<StaffPlan, 'id'> {};
export interface StaffUpdatePlanRequest extends Partial<StaffCreatePlanRequest> {}