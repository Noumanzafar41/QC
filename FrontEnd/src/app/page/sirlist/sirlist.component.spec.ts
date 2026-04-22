import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SirlistComponent } from './sirlist.component';

describe('SirlistComponent', () => {
  let component: SirlistComponent;
  let fixture: ComponentFixture<SirlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SirlistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SirlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
