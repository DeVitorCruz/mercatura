import { Tenant } from "../../platform/tenant.model";
import { StaffSubscription } from "../subscription/staff-subscription.model";
import { StaffUser } from "../user/staff-user.model";

export interface StaffTenant extends Omit<Tenant, 'subscription'> {
    is_active: boolean;
    plan_slug?: string;
    owner?: StaffUser;
    subscription?: StaffSubscription;
};


