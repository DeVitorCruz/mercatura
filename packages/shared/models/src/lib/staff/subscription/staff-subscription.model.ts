import { Gateway } from "../../gateway/gateway.type";
import { StaffTenant } from "../tenant/staff-tenant.model";
import { StaffPlan } from "../plan/staff-plan.model";

export type SubscriptionStatus = 
  'active' | 'cancelled' | 'past_due' | 'trialing';

export interface StaffSubscription {
  id: number;
  tenant_id: number;
  plan_id: number;  
  status: SubscriptionStatus;
  gateway: Gateway | null;
  gateway_subscription_id: string | null;
  current_period_start: string;
  current_period_end: string;
  cancelled_at?: string;
  tenant?: StaffTenant;
  plan?: StaffPlan;
};








