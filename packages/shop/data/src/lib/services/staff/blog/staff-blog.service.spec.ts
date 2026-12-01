import { TestBed } from '@angular/core/testing';
import { StaffBlogService } from './staff-blog.service';

describe('StaffBlogService', () => {
  let service: StaffBlogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffBlogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
