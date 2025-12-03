import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpsertCustomerProfilePage } from './upsert-customer-profile.page';

describe('UpsertCustomerProfilePage', () => {
  let component: UpsertCustomerProfilePage;
  let fixture: ComponentFixture<UpsertCustomerProfilePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertCustomerProfilePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
