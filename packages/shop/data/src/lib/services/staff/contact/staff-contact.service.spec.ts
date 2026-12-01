import { TestBed } from '@angular/core/testing';
import { StaffContactService } from './staff-contact.service';

describe('StaffContactService', () => {
  let service: StaffContactService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffContactService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
