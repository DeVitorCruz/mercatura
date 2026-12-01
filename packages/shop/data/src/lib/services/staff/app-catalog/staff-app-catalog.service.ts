import { Service } from '@angular/core';
import { ApiService } from '../../../api/api.service';
import { STAFF_URL } from '../STAFF_URL';
import { Observable } from 'rxjs';
import { StaffAppCatalog, Paginated, 
    StaffPlanResponse, StaffCreatePlanRequest, StaffUpdatePlanRequest } from '@mercatura/models';

@Service()
export class StaffAppCatalogService extends ApiService {
    protected override BASE_URL: string = STAFF_URL;

    getAll(params?: Record<string, string | number>): Observable<Paginated<StaffAppCatalog>> {
        return this.get<Paginated<StaffAppCatalog>>('app-types', params);
    }

    getOne(appType: string | number): Observable<StaffAppCatalog> {
        return this.get<StaffAppCatalog>(`app-types/${appType}`);
    }

    create(data: StaffCreatePlanRequest): Observable<StaffPlanResponse> {
        return this.post<StaffPlanResponse>('app-types', data);
    }

    update(appType: string | number, data: StaffUpdatePlanRequest): Observable<StaffPlanResponse> {
        return this.patch<StaffPlanResponse>(`app-types/${appType}`, data);
    }

    remove(appType: string | number): Observable<StaffPlanResponse> {
        return this.delete(`app-types/${appType}`);
    }
}
