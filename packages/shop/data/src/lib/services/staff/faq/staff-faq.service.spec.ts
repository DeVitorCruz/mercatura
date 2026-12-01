import { TestBed } from '@angular/core/testing';
import { StaffFaqService } from './staff-faq.service';

describe('StaffFaqService', () => {
  let service: StaffFaqService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffFaqService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
