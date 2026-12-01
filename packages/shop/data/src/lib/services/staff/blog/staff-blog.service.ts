import { Service } from '@angular/core';
import { ApiService } from '../../../api/api.service';
import { STAFF_URL } from '../STAFF_URL';
import { Observable } from 'rxjs';
import { Paginated, StaffBlog, StaffCreateBlogRequest, 
    StaffUpdateBlogRequest, StaffPublishBlogRequest, 
    StaffBlogResponse } from '@mercatura/models';

@Service()
export class StaffBlogService extends ApiService {
    protected override BASE_URL: string = STAFF_URL;

    getAll(params?: Record<string, string | number>): Observable<Paginated<StaffBlog>> {
        return this.get<Paginated<StaffBlog>>(`blog`, params);
    }
    
    getOne(id: number): Observable<StaffBlog> {
        return this.get<StaffBlog>(`blog/${id}`);
    }

    create(data: StaffCreateBlogRequest): Observable<StaffBlogResponse> {
        return this.post<StaffBlogResponse>('blog', data); 
    }

    update(id: number, data: StaffUpdateBlogRequest): Observable<StaffBlogResponse> {
        return this.patch<StaffBlogResponse>(`blog/${id}`, data);
    }

    publish(id: number, data: StaffPublishBlogRequest): Observable<StaffBlogResponse> {
        return this.patch<StaffBlogResponse>(`blog/${id}/publish`, data); 
    }

    remove(id: number): Observable<StaffBlogResponse> {
        return this.delete<StaffBlogResponse>(`blog/${id}`);
    }
}
