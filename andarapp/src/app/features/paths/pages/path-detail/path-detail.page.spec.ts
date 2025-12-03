import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PathDetailPage } from './path-detail.page';

describe('PathDetailPage', () => {
  let component: PathDetailPage;
  let fixture: ComponentFixture<PathDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PathDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
