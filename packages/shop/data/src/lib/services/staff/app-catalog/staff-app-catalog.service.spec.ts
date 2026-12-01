import { TestBed } from '@angular/core/testing';
import { StaffAppCatalogService } from './staff-app-catalog.service';

describe('StaffAppCatalogService', () => {
  let service: StaffAppCatalogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffAppCatalogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
