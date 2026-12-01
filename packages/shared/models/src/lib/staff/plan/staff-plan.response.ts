import { StaffPlan } from "./staff-plan.model";

export interface StaffPlanResponse {
    message?: string;
    plan?: Partial<StaffPlan>; 
};