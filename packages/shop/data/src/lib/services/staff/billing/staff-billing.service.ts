import { Service } from '@angular/core';
import { ApiService } from '../../../api/api.service';
import { STAFF_URL } from '../STAFF_URL';
import { Observable } from 'rxjs';
import { StaffSubscription, Paginated, 
    StaffTenantSubscriptionResponse, 
    StaffSubscriptionResponse, StaffUpdateBillingRequest } from '@mercatura/models';

@Service()
export class StaffBillingService extends ApiService {
    protected override BASE_URL: string = STAFF_URL;

    getAll(params?: Record<string, string | number>): Observable<Paginated<StaffSubscription>> {
        return this.get<Paginated<StaffSubscription>>('billing', params); 
    } 

    getOne(subscriptionId: number): Observable<StaffSubscription> {
        return this.get<StaffSubscription>(`billing/${subscriptionId}`);
    }
    
    getByTenant(tenantId: number): Observable<StaffTenantSubscriptionResponse> {
        return this.get<StaffTenantSubscriptionResponse>(`billing/tenant/${tenantId}`);
    }

    update(subscriptionId: number, data: StaffUpdateBillingRequest): Observable<StaffSubscriptionResponse> {
        return this.patch<StaffSubscriptionResponse>(`billing/${subscriptionId}`, data); 
    }
}
