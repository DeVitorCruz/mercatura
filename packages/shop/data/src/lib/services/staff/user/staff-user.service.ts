import { Service } from '@angular/core';
import { STAFF_URL } from '../STAFF_URL';
import { ApiService } from '../../../api/api.service';
import { Observable } from 'rxjs';
import { StaffUser, Paginated, 
    StaffUserResponse, StaffCreateUserRequest, 
    StaffUpdateUserRequest, StaffAssignRoleResponse,
    StaffAssignRoleRequest 
} from '@mercatura/models';

@Service()
export class StaffUserService extends ApiService {
    protected override BASE_URL: string = STAFF_URL;

    getAll(params?: Record<string, string | number>): Observable<Paginated<StaffUser>> {
        return this.get<Paginated<StaffUser>>('users', params);
    }

    getOne(id: number): Observable<StaffUser> {
        return this.get<StaffUser>(`users/${id}`);
    }

    create(data: StaffCreateUserRequest): Observable<StaffUserResponse> {
        return this.post<StaffUserResponse>('users', data);
    }

    update(id: number, data: StaffUpdateUserRequest): Observable<StaffUser> {
        return this.patch<StaffUser>(`users/${id}`, data);
    }

    assignRole(id: number, data: StaffAssignRoleRequest): Observable<StaffAssignRoleResponse> {
        return this.patch<StaffAssignRoleResponse>(`users/${id}/roles`, data);
    }

    remove(id: number): Observable<StaffUserResponse> {
        return this.delete<StaffUserResponse>(`users/${id}`);
    }
}
