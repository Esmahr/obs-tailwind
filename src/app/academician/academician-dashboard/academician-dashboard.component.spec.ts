import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcademicianDashboardComponent } from './academician-dashboard.component';

describe('AcademicianDashboardComponent', () => {
  let component: AcademicianDashboardComponent;
  let fixture: ComponentFixture<AcademicianDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcademicianDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcademicianDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
