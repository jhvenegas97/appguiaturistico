import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerProfileDetailPage } from './customer-profile-detail.page';

describe('CustomerProfileDetailPage', () => {
  let component: CustomerProfileDetailPage;
  let fixture: ComponentFixture<CustomerProfileDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerProfileDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
