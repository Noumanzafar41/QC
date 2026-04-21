import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreformOnlineInspectionFormComponent } from './preform-online-inspection-form.component';

describe('PreformOnlineInspectionFormComponent', () => {
  let component: PreformOnlineInspectionFormComponent;
  let fixture: ComponentFixture<PreformOnlineInspectionFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreformOnlineInspectionFormComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(PreformOnlineInspectionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
