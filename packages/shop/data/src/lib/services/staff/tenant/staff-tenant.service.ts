import { Service } from '@angular/core';
import { ApiService } from '../../../api/api.service';
import { STAFF_URL } from '../STAFF_URL';
import { Observable } from 'rxjs';
import { Paginated, 
    StaffTenant, StaffTenantResponse, 
    StaffCreateTenantRequest, StaffUpdateTenantRequest 
} from '@mercatura/models';


@Service()
export class StaffTenantService extends ApiService {
    protected override readonly BASE_URL: string = STAFF_URL;

    getAll(params?: Record<string, string | number>): Observable<Paginated<StaffTenant>> {
        return this.get<Paginated<StaffTenant>>(`tenants`, params);
    }

    getOne(id: string): Observable<StaffTenant> {
        return this.get<StaffTenant>(`tenants/${id}`);
    }

    create(data: StaffCreateTenantRequest): Observable<StaffTenantResponse> {
        return this.post<StaffTenantResponse>(`tenants`, data); 
    }

    update(id: number, data: StaffUpdateTenantRequest): Observable<StaffTenant> {
        return this.patch<StaffTenant>(`tenants/${id}`, data);
    }

    remove(id: number): Observable<StaffTenantResponse> {
        return this.delete<StaffTenantResponse>(`tenants/${id}`);
    }
}
