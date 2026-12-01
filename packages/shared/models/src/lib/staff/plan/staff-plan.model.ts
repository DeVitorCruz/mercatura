import { Plan } from "../../platform/tenant.model"; 

export type PlanName = 
    'free' | 'starter' | 'pro';

export interface StaffPlan extends Omit<Plan, 'features'> {
    id: number;
    features: Record<string, unknown> | null;
    is_active: boolean;
};