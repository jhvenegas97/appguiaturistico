import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpsertPathPage } from './upsert-path.page';

describe('UpsertPathPage', () => {
  let component: UpsertPathPage;
  let fixture: ComponentFixture<UpsertPathPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertPathPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
