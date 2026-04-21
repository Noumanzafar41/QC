import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IncommingInspectionFormComponent } from './incomming-inspection-form.component';

describe('IncommingInspectionFormComponent', () => {
  let component: IncommingInspectionFormComponent;
  let fixture: ComponentFixture<IncommingInspectionFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IncommingInspectionFormComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(IncommingInspectionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
